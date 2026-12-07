// Autenticación del panel de administración (compartida por login.js y observatorio-stats.js).
// - Si ADMIN_PASSWORD no está cargada (o está vacía), NADIE entra (falla cerrado).
// - El login emite un token firmado de 12 horas; el navegador ya no recibe la contraseña.
// - Se sigue aceptando la contraseña como Bearer solo para llamadas servidor a servidor (agentes), con límite de intentos.
import crypto from 'crypto';

const TTL_MS = 12 * 60 * 60 * 1000;

export function safeEqual(a, b) {
  const ha = crypto.createHash('sha256').update(String(a)).digest();
  const hb = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb); // hashes de largo fijo: no filtra el largo
}

export function adminConfigurado() {
  return typeof process.env.ADMIN_PASSWORD === 'string' && process.env.ADMIN_PASSWORD.trim().length > 0;
}

function claveFirma() {
  return crypto.createHmac('sha256', 'cm-admin-session-v1').update(process.env.ADMIN_PASSWORD || '').digest();
}

function firmar(exp) {
  return crypto.createHmac('sha256', claveFirma()).update(String(exp)).digest('hex');
}

export function emitirToken() {
  const exp = Date.now() + TTL_MS;
  return `v1.${exp}.${firmar(exp)}`;
}

// ¿El header Authorization trae un token de sesión válido o la contraseña (uso servidor a servidor)?
export function bearerValido(authHeader) {
  if (!adminConfigurado()) return false;
  const auth = authHeader || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  if (!token) return false;
  if (token.startsWith('v1.')) {
    const [, exp, firma] = token.split('.');
    if (!exp || !firma || !/^\d+$/.test(exp) || Number(exp) < Date.now()) return false;
    return safeEqual(firma, firmar(exp));
  }
  return safeEqual(token, process.env.ADMIN_PASSWORD);
}
