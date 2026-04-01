// src/lib/rate-limit.js

var attempts = new Map();
var MAX_ATTEMPTS = 5;
var BLOCK_DURATION = 15 * 60 * 1000;
var WINDOW = 10 * 60 * 1000;
var lastCleanup = Date.now();

function cleanup() {
  var now = Date.now();
  if (now - lastCleanup < 60000) return;
  lastCleanup = now;
  attempts.forEach(function(val, key) {
    if (now - val.firstAttempt > WINDOW + BLOCK_DURATION) {
      attempts.delete(key);
    }
  });
}

export function getClientIp(request) {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('cf-connecting-ip') ||
    request.headers.get('x-real-ip') ||
    '127.0.0.1'
  );
}

export function isBlocked(ip) {
  cleanup();
  var entry = attempts.get(ip);
  if (!entry) return { blocked: false, retryAfter: 0 };
  var now = Date.now();
  if (entry.blockedUntil && now < entry.blockedUntil) {
    return { blocked: true, retryAfter: Math.ceil((entry.blockedUntil - now) / 1000) };
  }
  if (entry.blockedUntil && now >= entry.blockedUntil) {
    attempts.delete(ip);
    return { blocked: false, retryAfter: 0 };
  }
  if (now - entry.firstAttempt > WINDOW) {
    attempts.delete(ip);
    return { blocked: false, retryAfter: 0 };
  }
  return { blocked: false, retryAfter: 0 };
}

export function recordFailedAttempt(ip) {
  var now = Date.now();
  var entry = attempts.get(ip);
  if (!entry || now - entry.firstAttempt > WINDOW) {
    attempts.set(ip, { count: 1, firstAttempt: now, blockedUntil: null });
    return;
  }
  entry.count++;
  if (entry.count >= MAX_ATTEMPTS) {
    entry.blockedUntil = now + BLOCK_DURATION;
  }
}

export function clearAttempts(ip) {
  attempts.delete(ip);
}