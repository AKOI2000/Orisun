import { createHmac, timingSafeEqual } from 'crypto';

const COOKIE_NAME = 'admin_session';
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 1 week

// Constant-time string comparison, so mismatches don't leak information
// via how long the comparison took.
function safeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

// Reads the auth config. Returns null if anything is missing, so every
// check below fails closed instead of falling back to a guessable default
// (an unset username/password would otherwise match an empty login).
function getAuthConfig() {
  const secret = process.env.SESSION_SECRET;
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;

  if (!secret || !username || !password) {
    console.error('Admin auth is disabled: SESSION_SECRET, ADMIN_USERNAME and ADMIN_PASSWORD must all be set.');
    return null;
  }
  return { secret, username, password };
}

// The signature covers the expiry plus both credentials, so a token can't
// be extended by editing its timestamp, and changing the username, password
// or secret invalidates every existing session.
function sign(expiresAt, config) {
  return createHmac('sha256', config.secret)
    .update(`${expiresAt}:${config.username}:${config.password}`)
    .digest('hex');
}

export async function checkCredentials(username, password) {
  const config = getAuthConfig();
  if (!config) return false;

  const validUsername = safeEqual(username, config.username);
  const validPassword = safeEqual(password, config.password);
  return validUsername && validPassword;
}

// Builds a fresh session cookie. Token format: "<expiresAt>.<signature>".
// Returns null if auth isn't configured.
export function getSessionCookie() {
  const config = getAuthConfig();
  if (!config) return null;

  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_MAX_AGE_SECONDS;

  return {
    name: COOKIE_NAME,
    value: `${expiresAt}.${sign(expiresAt, config)}`,
    options: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: SESSION_MAX_AGE_SECONDS,
    },
  };
}

export function isValidSessionToken(token) {
  if (typeof token !== 'string') return false;
  const config = getAuthConfig();
  if (!config) return false;

  const [expiresAtRaw, signature] = token.split('.');
  const expiresAt = Number(expiresAtRaw);
  if (!Number.isInteger(expiresAt) || !signature) return false;

  // Expired tokens are rejected server-side, not just left to the browser.
  if (expiresAt <= Math.floor(Date.now() / 1000)) return false;

  return safeEqual(signature, sign(expiresAt, config));
}

export const ADMIN_COOKIE_NAME = COOKIE_NAME;
