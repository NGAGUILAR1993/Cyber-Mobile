// "Vera falsa" para el staging: imita el webhook de n8n del agente web, pero NO toca WhatsApp,
// Gemini ni Mercado Pago. Devuelve siempre un resultado de ejemplo, para que la web funcione
// durante el análisis de seguridad sin gastar nada ni mandar mensajes reales.
import http from 'node:http';

const PUERTO = Number(process.env.PORT || 5699);

// Modelo opcional para pruebas de carga (scripts/carga/). Por defecto responde al instante, como siempre.
//   LATENCIA_MS      demora media de cada respuesta (imita IA + VirusTotal; valor SUPUESTO, no medido)
//   JITTER_MS        variación aleatoria (+/-) sobre esa demora
//   CONCURRENCIA_MAX consultas que se procesan a la vez; el resto espera en cola (imita un límite de n8n o de la IA)
//   FALLA_PCT        porcentaje de respuestas con error 500 (imita fallas de terceros)
const LATENCIA = Number(process.env.LATENCIA_MS || 0);
const JITTER = Number(process.env.JITTER_MS || 0);
const MAX_CONC = Number(process.env.CONCURRENCIA_MAX || 0);
const FALLA = Number(process.env.FALLA_PCT || 0);
let activas = 0;
const cola = [];
const pausa = (ms) => new Promise((r) => setTimeout(r, ms));
async function turno() {
    if (!MAX_CONC) return;
    if (activas >= MAX_CONC) await new Promise((r) => cola.push(r));
    activas++;
}
function soltar() { if (!MAX_CONC) return; activas--; const r = cola.shift(); if (r) r(); }

const RESPUESTA = {
    acceso: 'ok',
    nivel: 'alto',
    puntaje: 90,
    titulo: 'Ejemplo de staging: posible estafa',
    resumen: 'Respuesta de prueba del n8n falso. Acá iría el análisis real de Vera. No se consultó ningún servicio externo.',
    hallazgos: [
        { tipo: 'peligro', texto: 'Dominio creado hace pocos días (ejemplo)' },
        { tipo: 'alerta', texto: 'Pide datos personales (ejemplo)' }
    ],
    pasos: ['No cargues tus datos.', 'Cerrá la pestaña.'],
    modalidad: { nombre: 'Phishing bancario', slug: 'phishing-banco' },
    estadoSuscripcion: 'sin_suscripcion'
};

http.createServer(async (req, res) => {
    const trozos = [];
    for await (const t of req) { trozos.push(t); if (Buffer.concat(trozos).length > 8 * 1024 * 1024) break; }
    if (!LATENCIA && !MAX_CONC && !FALLA) console.log(new Date().toISOString(), req.method, req.url, 'firma:', Boolean(req.headers['x-cm-signature']));
    await turno();
    try {
        if (LATENCIA) await pausa(Math.max(0, LATENCIA + (Math.random() * 2 - 1) * JITTER));
    } finally { soltar(); }
    if (FALLA && Math.random() * 100 < FALLA) { res.statusCode = 500; return res.end('{"error":"falla simulada"}'); }
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify(RESPUESTA));
}).listen(PUERTO, () => console.log(`n8n falso (Vera de prueba) en http://localhost:${PUERTO}`));
