// src/lib/session.js
import { createHmac, timingSafeEqual, createHash } from 'node:crypto';

function getSecret() {
  var secret = import.meta.env.SESSION_SECRET || '';
  if (!secret || secret.length < 32) {
    console.warn('[session] SESSION_SECRET no definido. Usando fallback de desarrollo.');
    return 'dev-fallback-secret-change-me-in-production-please-32chars';
  }
  return secret;
}

function sign(payload) {
  var secret = getSecret();
  var header = Buffer.from(JSON.stringify({ alg: 'HS256' })).toString('base64url');
  var body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  var signature = createHmac('sha256', secret).update(header + '.' + body).digest('base64url');
  return header + '.' + body + '.' + signature;
}

function verify(token) {
  try {
    var secret = getSecret();
    var parts = token.split('.');
    if (parts.length !== 3) return null;
    var header = parts[0], body = parts[1], sig = parts[2];
    var expected = createHmac('sha256', secret).update(header + '.' + body).digest('base64url');
    var sigBuf = Buffer.from(sig, 'base64url');
    var expBuf = Buffer.from(expected, 'base64url');
    if (sigBuf.length !== expBuf.length) return null;
    if (!timingSafeEqual(sigBuf, expBuf)) return null;
    var payload = JSON.parse(Buffer.from(body, 'base64url').toString());
    if (payload.exp && Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

/**
 * Genera un hash corto de la IP para guardar en el token.
 * No se guarda la IP completa por privacidad, solo un hash para comparar.
 * @param {string} ip
 * @returns {string}
 */
export function hashIp(ip) {
  return createHash('sha256').update(ip || '').digest('hex').slice(0, 16);
}

/**
 * Crea un token de sesión firmado.
 * @param {object} user - Datos del usuario
 * @param {number} maxAgeSec - Duración en segundos
 * @param {string} ip - IP del cliente (se guarda como hash)
 * @returns {string}
 */
export function createSessionToken(user, maxAgeSec, ip) {
  var now = Date.now();
  var payload = {
    ...user,
    iat: now,
    exp: now + (maxAgeSec || 86400) * 1000,
    iph: ip ? hashIp(ip) : null,
  };
  return sign(payload);
}

/**
 * Verifica y decodifica un token de sesión.
 * @param {string} token
 * @returns {object|null}
 */
export function verifySessionToken(token) {
  return verify(token);
}

export var SESSION_COOKIE = 'go_session';
export var DEFAULT_MAX_AGE = 24 * 60 * 60;