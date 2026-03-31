// src/middleware.js
import { defineMiddleware } from 'astro:middleware';
import { verifySessionToken, SESSION_COOKIE, hashIp } from './lib/session';
import { CSRF_COOKIE, CSRF_HEADER, generateCsrfToken, validateCsrfToken, buildCsrfCookie } from './lib/csrf';
import { getClientIp } from './lib/rate-limit';

// ─────────────────────────────────────────────────────────────────────────────
// Rutas que SÍ requieren login.
// Todo lo demás es público por defecto (modelo e-commerce).
// ─────────────────────────────────────────────────────────────────────────────
var PROTECTED_ROUTES = [
  // Cuenta del usuario
  '/es/cuenta',
  '/en/cuenta',
  '/api/me',
  '/api/direcciones',
  '/api/tarjetas',

  // Finalizar compra y pedidos
  '/es/checkout',
  '/en/checkout',
  '/api/pago',
  '/api/pedidos',

  // Admin — cualquier subruta queda bloqueada
  '/es/admin',
  '/en/admin',
  '/api/admin',
];

// ─────────────────────────────────────────────────────────────────────────────
// Rutas donde NO se valida CSRF
// (sesión aún no existe o son operaciones de sólo lectura)
// ─────────────────────────────────────────────────────────────────────────────
var CSRF_EXEMPT = [
  '/api/public-key',
  '/api/logout',
  '/api/login',
  '/api/register',
  '/api/forgot-password',
  '/api/password-reset',
  '/api/carrito',       // añadir/quitar del carrito es público
  '/api/envio/cotizar',
  '/api/admin/productos',
  '/api/admin/usuarios',
  '/api/admin/categorias',
  '/api/admin/pedidos',
  '/api/admin/empresas',
  '/api/me',
  '/api/tarjetas',
  '/api/direcciones',
  '/api/me/addresses',
  '/api/me/pedidos',
  '/api/pago',
  '/api/pedidos',
  '/api/admin',
  '/api/productos',
];

var STATIC_PREFIXES = ['/images/', '/fonts/', '/favicon', '/_astro/'];

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────
function isStatic(pathname) {
  return STATIC_PREFIXES.some(function (p) { return pathname.startsWith(p); });
}

function isProtected(pathname) {
  var clean = pathname.replace(/\/$/, '') || '/';
  return PROTECTED_ROUTES.some(function (r) {
    return clean === r || clean.startsWith(r + '/');
  });
}

function isCsrfExempt(pathname) {
  var clean = pathname.replace(/\/$/, '') || '/';
  return CSRF_EXEMPT.some(function (r) {
    return clean === r || clean.startsWith(r + '/');
  });
}

function addSecurityHeaders(response) {
  response.headers.set('X-Frame-Options', 'SAMEORIGIN');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('X-XSS-Protection', '1; mode=block');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), interest-cohort=()');
  response.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  response.headers.set('Content-Security-Policy', [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://js.stripe.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdnjs.cloudflare.com",
    "font-src 'self' https://fonts.gstatic.com https://cdnjs.cloudflare.com",
    "img-src 'self' data: https: blob:",
    "connect-src 'self' https://api.countrystatecity.in https://*.turso.io https://api.stripe.com",
    "frame-src https://js.stripe.com https://hooks.stripe.com",
    "frame-ancestors 'self'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; '));
  return response;
}

function ensureCsrfCookie(request, response, isProd) {
  var existing = request.headers.get('cookie') || '';
  if (existing.includes(CSRF_COOKIE + '=')) return response;
  var token = generateCsrfToken();
  response.headers.append('Set-Cookie', buildCsrfCookie(token, isProd));
  return response;
}

function getCsrfFromCookies(request) {
  var cookies = request.headers.get('cookie') || '';
  var match = cookies.match(new RegExp(CSRF_COOKIE + '=([^;]+)'));
  return match ? match[1] : null;
}

// ─────────────────────────────────────────────────────────────────────────────
// Middleware principal
// ─────────────────────────────────────────────────────────────────────────────
export var onRequest = defineMiddleware(async function (context, next) {
  var pathname = context.url.pathname;
  var request = context.request;
  var method = request.method.toUpperCase();
  var isProd = import.meta.env.PROD;

  // Archivos estáticos: pasar directo, sin lógica
  if (isStatic(pathname)) return next();

  try {
    // ── CSRF: validar en POST / PUT / DELETE no exentos ───────────────────
    if (
      (method === 'POST' || method === 'PUT' || method === 'DELETE') &&
      !isCsrfExempt(pathname)
    ) {
      var csrfCookie = getCsrfFromCookies(request);
      var csrfHeader = request.headers.get(CSRF_HEADER);

      if (!validateCsrfToken(csrfCookie, csrfHeader)) {
        console.warn('[middleware] CSRF inválido en', method, pathname);
        return new Response(
          JSON.stringify({ error: 'Token de seguridad inválido. Recarga la página e intenta de nuevo.' }),
          { status: 403, headers: { 'Content-Type': 'application/json' } }
        );
      }
    }

    // ── Sesión ────────────────────────────────────────────────────────────
    var token = context.cookies.get(SESSION_COOKIE)?.value || null;
    var session = token ? verifySessionToken(token) : null;

    // ── Validar IP si hay sesión activa ───────────────────────────────────
    if (session && session.iph) {
      var currentIp = getClientIp(request);
      var currentIpHash = hashIp(currentIp);

      if (session.iph !== currentIpHash) {
        console.warn('[middleware] IP cambió para sesión de', session.correo, '- sesión invalidada');
        var lang = pathname.split('/')[1] || 'es';
        var validLangs = ['es', 'en'];
        var safeLang = validLangs.includes(lang) ? lang : 'es';

        return new Response(null, {
          status: 302,
          headers: [
            ['Location', '/' + safeLang + '/login'],
            ['Set-Cookie', SESSION_COOKIE + '=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax'],
            ['Set-Cookie', 'authSession=; Path=/; Max-Age=0; SameSite=Lax'],
          ],
        });
      }
    }

    // Exponer sesión a todas las páginas (null si no está loggeado)
    context.locals.user = session;
    context.locals.isAuthenticated = !!session;

    // ── Si ya está loggeado, redirigir fuera de login/register ────────────
    if (session && (pathname.includes('/login') || pathname.includes('/register'))) {
      var lang = pathname.split('/')[1] || 'es';
      var validLangs = ['es', 'en'];
      var safeLang = validLangs.includes(lang) ? lang : 'es';
      return context.redirect('/' + safeLang + '/');
    }

    // ── Ruta protegida sin sesión → redirigir a login ─────────────────────
    if (!session && isProtected(pathname)) {
      var segments = pathname.split('/');
      var urlLang = segments[1] || 'es';
      var validLangs = ['es', 'en'];
      var safeLang = validLangs.includes(urlLang) ? urlLang : 'es';
      return context.redirect('/' + safeLang + '/login');
    }

    // ── Continuar y aplicar cabeceras de seguridad ────────────────────────
    var response = await next();
    response = addSecurityHeaders(response);
    response = ensureCsrfCookie(request, response, isProd);
    return response;

  } catch (error) {
    console.error('[middleware] Error:', error);
    context.locals.user = null;
    context.locals.isAuthenticated = false;
    var response = await next();
    response = addSecurityHeaders(response);
    return response;
  }
});