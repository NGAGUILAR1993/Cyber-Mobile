// Prueba de carga escalonada para el agente web de Vera. SOLO contra un entorno de prueba.
//
// Sube la cantidad de usuarios simultáneos por etapas (5, 10, 25, ...) y mide, en cada una:
// consultas por segundo, latencia (p50, p95, p99, máxima) y errores. Corta si el entorno se degrada.
//
// Seguridad: se niega a correr contra producción. Solo acepta localhost, redes privadas o hosts que
// se habiliten a propósito con CARGA_PERMITIDOS=host1,host2. Los dominios reales de Cyber Mobile,
// Railway, Vercel, Meta y WhatsApp están bloqueados siempre, aunque se los habilite.
//
// Uso:  node scripts/carga/carga.mjs --url http://localhost:8080 --etapas 5,10,25,50,100 --duracion 30
// Ver scripts/carga/LEEME.md.
import { writeFileSync } from 'node:fs';
import crypto from 'node:crypto';

const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > -1 && process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[i + 1] : d; };
const BASE = arg('url', 'http://localhost:8080');
const RUTA = arg('ruta', '/api/agente/consulta');
const ETAPAS = arg('etapas', '5,10,25,50,100').split(',').map(Number).filter((n) => n > 0);
const DURACION = Number(arg('duracion', '30'));        // segundos por etapa
const TIMEOUT = Number(arg('timeout', '60')) * 1000;   // milisegundos por consulta
const CORTE_ERRORES = Number(arg('corte-errores', '20')); // % de errores que frena la prueba
const CORTE_P95 = Number(arg('corte-p95', '60')) * 1000;  // p95 en ms que frena la prueba
const SALIDA = arg('salida', '');
const ORIGEN = arg('origen', process.env.AGENTE_ORIGEN_LOCAL || 'http://localhost:8080');

// ---- Freno de seguridad: nunca producción ----
const PROHIBIDOS = [/cybermobile\.com\.ar/i, /railway\.app/i, /vercel\.app/i, /evolution/i, /whatsapp/i, /facebook\.com/i, /\bmeta\.com/i, /googleapis\.com/i, /virustotal/i, /mercadopago|mercadolibre/i];
const hostDe = (u) => new URL(u).hostname;
function esPrivado(h) {
    if (h === 'localhost' || h === '::1' || h === '[::1]') return true;
    const m = h.match(/^(\d+)\.(\d+)\.(\d+)\.(\d+)$/);
    if (m) { const [a, b] = [Number(m[1]), Number(m[2])]; return a === 127 || a === 10 || (a === 192 && b === 168) || (a === 172 && b >= 16 && b <= 31); }
    return false;
}
function verificarDestino() {
    let host;
    try { host = hostDe(BASE); } catch { console.error('URL inválida:', BASE); process.exit(2); }
    if (PROHIBIDOS.some((re) => re.test(host))) { console.error(`NO. ${host} parece producción o un tercero real. Esta prueba solo corre contra un entorno aislado.`); process.exit(2); }
    const permitidos = String(process.env.CARGA_PERMITIDOS || '').split(',').map((x) => x.trim()).filter(Boolean);
    if (!esPrivado(host) && !permitidos.includes(host)) {
        console.error(`NO. ${host} no es localhost ni red privada. Si es un entorno de prueba tuyo y aislado, habilitalo con CARGA_PERMITIDOS=${host}`);
        process.exit(2);
    }
    return host;
}
const host = verificarDestino();

// ---- Utilidades ----
const pct = (v, p) => (v.length ? v[Math.min(v.length - 1, Math.floor((p / 100) * v.length))] : 0);
const ipFalsa = () => `10.${crypto.randomInt(0, 256)}.${crypto.randomInt(0, 256)}.${crypto.randomInt(1, 255)}`;
const cuerpo = () => JSON.stringify({ tipo: 'link', valor: `https://ejemplo-${crypto.randomBytes(5).toString('hex')}.test/ingresar` });

async function una() {
    const t0 = performance.now();
    const ctl = new AbortController();
    const to = setTimeout(() => ctl.abort(), TIMEOUT);
    try {
        const r = await fetch(BASE + RUTA, {
            method: 'POST',
            headers: { 'content-type': 'application/json', origin: ORIGEN, 'x-forwarded-for': ipFalsa() },
            body: cuerpo(), signal: ctl.signal
        });
        await r.arrayBuffer();
        return { ms: performance.now() - t0, codigo: r.status };
    } catch (e) {
        return { ms: performance.now() - t0, codigo: e.name === 'AbortError' ? 'timeout' : 'red' };
    } finally { clearTimeout(to); }
}

async function etapa(usuarios) {
    const fin = Date.now() + DURACION * 1000;
    const res = [];
    await Promise.all(Array.from({ length: usuarios }, async () => {
        while (Date.now() < fin) res.push(await una());
    }));
    const ok = res.filter((r) => r.codigo >= 200 && r.codigo < 300);
    const lat = ok.map((r) => r.ms).sort((a, b) => a - b);
    const codigos = {};
    for (const r of res) codigos[r.codigo] = (codigos[r.codigo] || 0) + 1;
    return {
        usuarios, consultas: res.length, ok: ok.length,
        errores_pct: res.length ? +(100 * (res.length - ok.length) / res.length).toFixed(1) : 100,
        por_segundo: +(res.length / DURACION).toFixed(1),
        p50_ms: Math.round(pct(lat, 50)), p95_ms: Math.round(pct(lat, 95)), p99_ms: Math.round(pct(lat, 99)), max_ms: Math.round(lat.at(-1) || 0),
        codigos
    };
}

console.log(`Prueba de carga contra ${BASE}${RUTA}  (host permitido: ${host})`);
console.log(`Etapas: ${ETAPAS.join(', ')} usuarios simultáneos · ${DURACION} s por etapa · timeout ${TIMEOUT / 1000} s\n`);
const informe = { fecha: new Date().toISOString(), url: BASE + RUTA, duracion_etapa_s: DURACION, etapas: [], frenada_en: null };
for (const n of ETAPAS) {
    const r = await etapa(n);
    informe.etapas.push(r);
    console.log(`${String(n).padStart(4)} usuarios | ${String(r.por_segundo).padStart(6)} cons/s | p50 ${r.p50_ms} ms | p95 ${r.p95_ms} ms | p99 ${r.p99_ms} ms | errores ${r.errores_pct}% | ${JSON.stringify(r.codigos)}`);
    if (r.errores_pct >= CORTE_ERRORES || r.p95_ms >= CORTE_P95) { informe.frenada_en = n; console.log(`\nSe frena en ${n} usuarios: errores ${r.errores_pct}% o p95 ${r.p95_ms} ms superan el corte.`); break; }
    await new Promise((s) => setTimeout(s, 2000)); // respiro entre etapas
}
if (SALIDA) { writeFileSync(SALIDA, JSON.stringify(informe, null, 2)); console.log('\nInforme guardado en', SALIDA); }
