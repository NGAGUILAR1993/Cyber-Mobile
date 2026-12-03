# 03/12: copy público alineado con la prueba por uso y vista de clics del link corto

Aprobado por Germán el 03/12 en el Centro de Mando. Sin claves ni datos personales. Commits en la rama `claude/web-improvements-cyber-app-kq7rww`.

## Tarea 1: copy de la prueba (V52: hasta 5 casos analizados, sin límite de días)
- **Antes:** 53 apariciones de "7 días" / "siete días" en 26 archivos (fuera de `scripts/`, `redes/`, `.claude/`, `docs/`). **Después:** 5 (3 en `CLAUDE.md`, 2 en `agente/agente.js`, ninguna se refiere a la prueba pública).
- **Páginas de producto** (dicen "prueba gratuita hasta 5 casos analizados, sin límite de días"): `index.html` (metas description y og, ítem del hero, nota de planes, bloque de contacto), `precios.html`, `terminos.html` (solo esa frase, sin tocar cláusulas), `reembolsos.html` (misma frase de prueba; la garantía de 30 días no cambia), `agente/index.html` (JSON-LD, caja de WhatsApp y banner), `observatorio/index.html`, `observatorio/informe-observatorio.html`, `informe-fraude-digital/index.html`. Meta description de la portada: 154 caracteres (≤155).
- **Tarjetas, alertas y link corto (sin la palabra "gratis", sin prueba):** `api/tarjeta.js` ("Verificalo en segundos con Vera."), `api/_lib/alerta.js` (alerta semanal), `api/estafa.js` (ficha), `api/vera.js` (el mensaje prellenado de WhatsApp pasó de "Hola Vera, quiero probar 7 días gratis" a "Hola Vera, quiero probar").
- **Guías:** se editó la fuente (`guias/guias.json` y el botón de `scripts/guias/generar.mjs`, ahora "Probala por WhatsApp") y se regeneró con `node scripts/guias/generar.mjs`: 10 guías + índice. El bloque de la portada entre `guias:inicio` y `guias:fin` quedó idéntico a su fuente (el diff de `index.html` no lo toca). Títulos y descripciones de guías no cambiaron.
- `agente/agente.js`: el botón pasó de "Probar 7 días en WhatsApp" a "Probar en WhatsApp" (solo texto; no se agregó JS).
- Precios: sin cambios. Revisión de seguridad (`node scripts/seguridad/revisar.mjs`): OK.

### Apariciones que quedan y por qué
- `agente/agente.js:18`: texto de ejemplo de un mensaje de estafa ("7 días") en la lista de ejemplos: no es la prueba.
- `agente/agente.js:287`: ejemplo de estafa "$400.000 en 7 días" (ganancia imposible): no es la prueba.
- `CLAUDE.md` (3 líneas): memoria interna; la de planes ya dice "antes 7 días" y las otras dos son historia de reglas del dueño (CTA del 20/11). No es copy público; se deja para que Germán decida si se limpia.
- Quedan "gratis" sin "7 días" que no se tocaron: guías (botón "Probá Vera gratis" de `generar.mjs`), `agente/index.html` botón "Probar gratis", textos de la extensión ("consultas gratis"). Son páginas de producto o guías, fuera del pedido.

### Para decidir (Germán)
1. `agente/index.html` (JSON-LD) todavía lista un "Plan Protección" a ARS 10000, precio viejo. No se tocó (no se cambian precios sin pedido). Conviene alinearlo con los planes vigentes.
2. En tarjetas, alertas y la ficha se sacó la mención de la prueba. Si se quiere decir algo ahí, que sea sobre lo que Vera hace (regla del 20/11).
3. El flujo n8n `Enviar Tarjeta Red` todavía dice "7 días gratis" en la tarjeta de caso (pendiente menor del cambio V52, está en n8n, no en el repo).
4. El mensaje prellenado de WhatsApp cambió. Ni el repo ni los informes muestran que n8n dependa del texto "quiero probar 7 días gratis", pero conviene probar un clic real en `/vera?o=bio`.

## Tarea 2: vista de clics del link corto
- **Qué cambió:** `GET /api/stats?vista=vera` (rewrite con `has: query vista=vera` en `vercel.json`, antes del rewrite de `?vista=eventos`) llega a `api/observatorio-stats.js`, que ya tenía una vista `vera` de 30 días. Ahora devuelve los últimos 14 días: `{ dias, origenes, totales, porDia: [{ dia, clics: {origen: n}, total }] }`, con todos los días (también los de 0) y los orígenes ordenados por total. Sin funciones nuevas (siguen 12). Solo conteos por origen: sin IP ni datos personales. Los nombres de origen se normalizan (`[a-z0-9_-]{1,24}`, si no, "otro").
- **Formato en Redis:** `HGETALL cm:vera:clics:<AAAA-MM-DD>` (fecha de Buenos Aires), campo = origen, valor = conteo; `api/vera.js` lo guarda con `HINCRBY` y vence a los 120 días. `/vera` no cuenta bots de vista previa.
- **Protección:** la misma de las otras vistas: `Authorization: Bearer <token de admin>` verificado en servidor con comparación en tiempo constante; sin token da 401.
- **Admin (`admin.html`, pestaña Observatorio):** el bloque "Clics a Vera por origen (últimos 14 días)" ahora es una tabla día por origen con totales. Todo el texto va escapado (`esc`). Sin polling nuevo: carga al abrir la sección y no se vuelve a pedir antes de 60 s.
- **Cómo se probó:** el Redis real no está accesible. Se corrió el handler contra un Redis simulado con datos de ejemplo (incluidos un origen con HTML y un valor no numérico): 401 sin token, 200 con token, 14 días, orígenes y totales correctos, el origen raro cae en "otro". Control de seguridad en verde.
- **Qué falta para ver datos reales:** que el deploy salga con `REDIS_URL` y `ADMIN_PASSWORD` (ya existen) y que haya clics registrados desde el deploy de `api/vera.js` (los contadores existen desde fines de octubre). Abrir el admin, entrar a Observatorio y mirar la tabla; si dice "Todavía no hay clics", revisar en Redis las claves `cm:vera:clics:*`. Verificar también en producción que `/api/stats?vista=vera` (con el rewrite) devuelva la vista de clics y `/api/stats` la de eventos, porque el rewrite no se pudo probar localmente.
