import Redis from 'ioredis';
import { bearerValido } from './_lib/admin.js';

let redisClient;
function getRedisClient() {
  if (!redisClient) redisClient = new Redis(process.env.REDIS_URL);
  return redisClient;
}

// Agrega snapshots por período
function agrupar(historia, periodo) {
  const buckets = {};
  for (const h of historia) {
    const d = new Date(h.fecha);
    let key;
    if (periodo === 'semana') {
      const t = new Date(d); t.setDate(d.getDate() - d.getDay());
      key = t.toISOString().slice(0, 10);
    } else if (periodo === 'mes') {
      key = d.toISOString().slice(0, 7);
    } else {
      key = String(d.getFullYear());
    }
    buckets[key] = buckets[key] || { periodo: key, snapshots: 0, modalidades: {}, riesgo: { alto: 0, medio: 0, bajo: 0 }, canales: {} };
    const b = buckets[key];
    b.snapshots++;
    (h.top || []).forEach(t => {
      b.modalidades[t.n] = (b.modalidades[t.n] || 0) + (t.act || 0);
      if (t.riesgo && b.riesgo[t.riesgo] !== undefined) b.riesgo[t.riesgo]++;
      if (t.canal) b.canales[t.canal] = (b.canales[t.canal] || 0) + 1;
    });
  }
  // top modalidades por período (promedio de ACT)
  return Object.values(buckets).map(b => {
    const top = Object.entries(b.modalidades)
      .map(([n, s]) => ({ nombre: n, actProm: Math.round(s / b.snapshots) }))
      .sort((a, z) => z.actProm - a.actProm).slice(0, 10);
    return { periodo: b.periodo, snapshots: b.snapshots, top, riesgo: b.riesgo, canales: b.canales };
  }).sort((a, z) => a.periodo < z.periodo ? 1 : -1);
}

// ---------- Clics del link corto /vera (vista=vera) ----------
const CLICS_DIAS = 14;
// Fechas AAAA-MM-DD de Buenos Aires, de hoy hacia atrás.
export function ultimosDias(n, ahora = Date.now()) {
  const fmt = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Argentina/Buenos_Aires' });
  const dias = [];
  for (let i = 0; i < n; i++) dias.push(fmt.format(new Date(ahora - i * 86400000)));
  return dias;
}
// dias: fechas (hoy primero); filas: el HGETALL de cada día ({origen: conteo}). Devuelve solo conteos:
// { dias, origenes (por total desc), totales, porDia: [{dia, clics:{origen:n}, total}] } con todos los días, también los de 0.
export function armarClicsVera(dias, filas) {
  const totales = {};
  const porDia = dias.map((d, i) => {
    const clics = {};
    let total = 0;
    for (const [k, v] of Object.entries(filas[i] || {})) {
      const n = Math.max(0, Math.floor(Number(v)) || 0);
      const origen = /^[a-z0-9_-]{1,24}$/.test(k) ? k : 'otro';
      if (!n) continue;
      clics[origen] = (clics[origen] || 0) + n;
      totales[origen] = (totales[origen] || 0) + n;
      total += n;
    }
    return { dia: d, clics, total };
  });
  const origenes = Object.keys(totales).sort((a, z) => totales[z] - totales[a] || (a < z ? -1 : 1));
  return { dias, origenes, totales, porDia };
}

export default async function handler(req, res) {
  // Auth server-side: token de sesión firmado (o la contraseña, solo servidor a servidor).
  // Los intentos fallidos se cuentan por IP ANTES de comparar: 10 fallos cada 15 min y se bloquea.
  const ipAuth = (req.headers['x-forwarded-for'] || 'unknown').split(',')[0].trim();
  const kFail = `rl:statsfail:${ipAuth}`;
  try {
    const fallos = parseInt(await getRedisClient().get(kFail) || '0', 10);
    if (fallos >= 10) return res.status(429).json({ error: 'Demasiados intentos. Esperá 15 minutos.' });
  } catch (e) { /* si Redis no responde, la comparación sigue siendo la barrera */ }
  if (!bearerValido(req.headers.authorization)) {
    try {
      const r = getRedisClient();
      const n = await r.incr(kFail);
      if (n === 1) await r.expire(kFail, 900);
    } catch (e) { /* idem */ }
    return res.status(401).json({ error: 'Acceso denegado' });
  }
  if (req.method !== 'GET') return res.status(405).json({ error: 'Método no permitido' });

  // /api/stats (vercel.json lo reescribe a ?vista=eventos): últimos 1000 eventos de la web para el admin.
  // Va en esta misma función para no pasar el límite de funciones de Vercel.
  if (req.query && req.query.vista === 'eventos') {
    try {
      const rawItems = await getRedisClient().lrange('cyber_events', 0, 1000);
      return res.status(200).json(rawItems.map(item => { try { return JSON.parse(item); } catch { return null; } }).filter(Boolean));
    } catch (error) {
      console.error('observatorio-stats (eventos):', error.message);
      return res.status(500).json({ error: 'Error leyendo datos' });
    }
  }

  // ?vista=vera (también GET /api/stats?vista=vera, por rewrite): clics del link corto /vera?o=<origen> de los
  // últimos 14 días, por origen y por día (HGETALL cm:vera:clics:<fecha>, fecha de Buenos Aires). Solo conteos.
  if (req.query && req.query.vista === 'vera') {
    try {
      const r = getRedisClient();
      const dias = ultimosDias(CLICS_DIAS);
      const filas = await Promise.all(dias.map(d => r.hgetall(`cm:vera:clics:${d}`)));
      return res.status(200).json(armarClicsVera(dias, filas));
    } catch (error) {
      console.error('observatorio-stats (vera):', error.message);
      return res.status(500).json({ error: 'Error leyendo clics' });
    }
  }

  try {
    const redis = getRedisClient();

    // Rate limit por IP (evita scraping del panel aun con token)
    const ip = (req.headers['x-forwarded-for'] || 'unknown').split(',')[0].trim();
    const k = `rl:obsstats:${ip}`;
    const hits = await redis.incr(k);
    if (hits === 1) await redis.expire(k, 60);
    if (hits > 30) return res.status(429).json({ error: 'Demasiadas solicitudes' });

    const raw = await redis.get('observatorio:historia');
    const historia = raw ? JSON.parse(raw) : [];

    const ultimo = historia.length ? historia[historia.length - 1] : null;
    const cuarentenaRaw = await redis.get('observatorio:cuarentena');
    const cuarentena = cuarentenaRaw ? JSON.parse(cuarentenaRaw) : [];
    const logRaw = await redis.lrange('observatorio:log', 0, 49);
    const log = logRaw.map(x => { try { return JSON.parse(x); } catch { return null; } }).filter(Boolean);

    return res.status(200).json({
      ultimo,
      totalSnapshots: historia.length,
      semanal: agrupar(historia, 'semana').slice(0, 12),
      mensual: agrupar(historia, 'mes').slice(0, 12),
      anual: agrupar(historia, 'anio'),
      cuarentena: cuarentena.slice(-20),
      log
    });
  } catch (e) {
    console.error('observatorio-stats error:', e.message);
    return res.status(500).json({ error: 'Error leyendo métricas' });
  }
}
