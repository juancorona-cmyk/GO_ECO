// src/pages/api/login.js
import { createClient } from "@libsql/client";
import { verifyPassword } from '../../lib/auth-utils.js';
import { decryptPassword } from '../../lib/crypto';
import { cleanEmail, cleanInput } from '../../lib/sanitize';
import { getClientIp, isBlocked, recordFailedAttempt, clearAttempts } from '../../lib/rate-limit';
import {
  createSessionToken,
  SESSION_COOKIE,
  DEFAULT_MAX_AGE,
} from '../../lib/session';

var db = createClient({
  url: import.meta.env.ECOMERS_DATABASE_URL || process.env.ECOMERS_DATABASE_URL,
  authToken: import.meta.env.ECOMERS_AUTH_TOKEN || process.env.ECOMERS_AUTH_TOKEN,
});

function buildCookieHeader(name, value, options) {
  var parts = [name + '=' + encodeURIComponent(value)];
  if (options.path)     parts.push('Path=' + options.path);
  if (options.maxAge)   parts.push('Max-Age=' + options.maxAge);
  if (options.httpOnly) parts.push('HttpOnly');
  if (options.secure)   parts.push('Secure');
  if (options.sameSite) parts.push('SameSite=' + options.sameSite);
  return parts.join('; ');
}

export async function POST({ request }) {
  var ip = getClientIp(request);

  try {
    // ── Rate limiting: verificar si la IP está bloqueada ──
    var blockCheck = isBlocked(ip);
    if (blockCheck.blocked) {
      return new Response(
        JSON.stringify({
          error: 'Demasiados intentos fallidos. Intenta de nuevo en ' + Math.ceil(blockCheck.retryAfter / 60) + ' minutos.',
        }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'Retry-After': String(blockCheck.retryAfter),
          },
        }
      );
    }

    var formData = await request.formData();
    var correoRaw = formData.get('correo');
    var contrasenaRaw = formData.get('contrasena');
    var correo = cleanEmail(correoRaw || '');

    if (!correo || !contrasenaRaw) {
      return new Response(
        JSON.stringify({ error: 'Correo y contraseña son requeridos' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Desencriptar contraseña RSA (con fallback)
    var contrasena;
    try {
      contrasena = decryptPassword(contrasenaRaw);
    } catch (err) {
      contrasena = contrasenaRaw;
    }

    // Buscar usuario en Turso
    var usuario = null;
    try {
      var result = await db.execute({
        sql: `SELECT Id, Nombre, Apellido_Paterno, Apellido_Materno, Correo, Contrasena, Rol, Telefono, Fecha_Creacion 
              FROM Usuario 
              WHERE LOWER(Correo) = LOWER(?)`,
        args: [correo.trim()]
      });
      if (result.rows && result.rows.length > 0) {
        usuario = result.rows[0];
      }
    } catch (dbError) {
      console.error('[api/login] Database error:', dbError);
      return new Response(
        JSON.stringify({ error: 'Error al verificar credenciales' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    if (!usuario) {
      recordFailedAttempt(ip);
      return new Response(
        JSON.stringify({ error: 'Correo o contraseña incorrectos' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Verificar contraseña
    var hashedPassword = usuario.Contrasena;
    var splitParts = hashedPassword.split(':');
    var hash = splitParts[0];
    var salt = splitParts[1];

    if (!hash || !salt) {
      return new Response(
        JSON.stringify({ error: 'Error al verificar credenciales' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    var isPasswordValid = verifyPassword(contrasena, hash, salt);

    if (!isPasswordValid) {
      recordFailedAttempt(ip);
      return new Response(
        JSON.stringify({ error: 'Correo o contraseña incorrectos' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // ── Login exitoso: limpiar intentos fallidos ──
    clearAttempts(ip);

    // Crear token con IP incluida
    var token = createSessionToken(
      {
        userId: usuario.Id,
        correo: usuario.Correo,
        nombre: usuario.Nombre,
        apellidoPaterno: usuario.Apellido_Paterno,
        rol: usuario.Rol,
      },
      DEFAULT_MAX_AGE,
      ip,
    );

    var isProd = import.meta.env.PROD;

    // Cookie segura (httpOnly)
    var secureCookie = buildCookieHeader(SESSION_COOKIE, token, {
      httpOnly: true,
      secure: isProd,
      sameSite: 'Lax',
      path: '/',
      maxAge: DEFAULT_MAX_AGE,
    });

    // Cookie legible para el frontend (UI)
    var publicSessionData = JSON.stringify({
      userId: usuario.Id,
      correo: cleanInput(usuario.Correo || ''),
      nombre: cleanInput(usuario.Nombre || ''),
      rol: cleanInput(usuario.Rol || ''),
      timestamp: Date.now(),
    });

    var publicCookie = buildCookieHeader('authSession', publicSessionData, {
      httpOnly: false,
      secure: isProd,
      sameSite: 'Lax',
      path: '/',
      maxAge: DEFAULT_MAX_AGE,
    });

    var headers = new Headers();
    headers.append('Content-Type', 'application/json');
    headers.append('Set-Cookie', secureCookie);
    headers.append('Set-Cookie', publicCookie);

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Inicio de sesión exitoso',
        user: {
          id: usuario.Id,
          nombre: cleanInput(usuario.Nombre || ''),
          apellidoPaterno: cleanInput(usuario.Apellido_Paterno || ''),
          correo: cleanInput(usuario.Correo || ''),
          rol: cleanInput(usuario.Rol || ''),
        },
      }),
      { status: 200, headers: headers }
    );

  } catch (error) {
    console.error('[api/login] Error:', error);
    return new Response(
      JSON.stringify({ error: 'Error interno del servidor' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}