<!-- Movido tal cual desde CLAUDE.md (líneas 210-235) el 02/12/2026. Estado al 20/10 y Pendientes. -->

## Estado al 20/10 (traspaso de la sesión original)
- **Sesiones (desde el 20/10):** las tareas automáticas corren en la sesión "Cyber Mobile · Operaciones" (`session_01MxYYsnjkKK9JefcQK7TQcs`, con Gmail, n8n, Claude Docs, Higgsfield y GitHub). La sesión original (`session_01Fx8nG8n9zT2oynar78L9kM`) queda libre para el dueño; sus tareas viejas quedaron apagadas. Donde este archivo dice "ligada a la sesión original", hoy es la de Operaciones.
- **Tareas programadas** (ids para `update_trigger`): **Redes: propuesta diaria para aprobar** `trig_01Rj7Ey2o5mu6tTTyfwTUaw5` (07:12, **en esta sesión** session_01Fx8nG8n9zT2oynar78L9kM — propone, no produce sin OK) · ~~Redes diario `trig_0169854CEhxh1PpEPSUtiaKE` (apagada 09/11)~~ · ~~Mail pieza del día `trig_01TVTmoHNQKmXc4Nj2dH8cyo` (apagada 09/11)~~ · (resto en Operaciones:) TikTok automático `trig_01TsfWL4KwNAGocaDwgxqkw4` · Equipo: una tarea por día `trig_01Syyjz1Sf6LpdUiS419Zvzi` · Vera conversión (mié) `trig_01Cq6J6pXdPz7tB4nxZUAaYe` · Seguridad (vie) `trig_01XB8NnmXu2vMmGKeWzBNzg4` · Control alerta (mar) `trig_014hpQrV2WqPQ2CoDAXomPG8` · Mail pieza del día (11:22, sesión nueva cada vez con Gmail) `trig_01TVTmoHNQKmXc4Nj2dH8cyo`. Pausadas (sesión original): Comercial `trig_014nRTL9a2s8eXG5LBsSyC9d`, Relaciones `trig_01N5xRBSQu8gk9eZkGGcerpm`, SEO `trig_013WcfiVn5HWPtHzwCCkD3Nb`.
- **Piezas listas:** 20/10 "El Observatorio" (cierre "Animate a escribirle · 7 días gratis"; el dueño pidió que saliera ese día) y 21/10 "¿Ese link de PAMI es estafa?" (recorridos de la web real, `redes/2026-10-20/` y `redes/2026-10-21/`, todo en 30 s; el TikTok del 21, ahora el de PAMI, lo toma la tarea automática). Herramientas en `scripts/redes/grabacion/` (plantilla de grabación de celular y grabación de la web real). Pedido del dueño: piezas que parezcan grabadas de un celular, nada de maquetas.
- **TikTok:** quedan 2 episodios sin publicar en `scripts/tiktok/episodios.json`; la próxima corrida agrega 3.
- **Rechazado por el dueño (19/10):** concurso "la madre más desconfiada" y la serie/personaje "La Vieja Invicta".
- **Diario Época:** nota sobre un papá al que le vaciaron la cuenta tras bajar una app (es el #1 del Observatorio, "App de acceso remoto"). Se le mandaron al dueño el mail y el DM para el diario; él los envía.
- **Embudo (19/10):** en 7 días ninguna persona nueva le escribió a Vera; 0 pagos. Campaña "Primeros 10" en `scripts/campanas/2026-10-19-primeros-10.md`. Los botones de prueba de la web ya pasan por `/vera?o=web`; falta una vista para leer los clics de Redis (propuesta: `?vista=vera` en `api/observatorio-stats.js` + tabla en `admin.html`).
- **Alerta del lunes:** el 19/10 n8n la "envió" a 7 números, pero Meta solo entrega a quien escribió en las últimas 24 h (imagen o texto, da igual; fuera de esa ventana solo plantillas pagas). Propuesto al dueño, sin respuesta: guardar el estado de entrega de Meta para saber a quién llegó, publicar la alerta en el canal de WhatsApp, y que Vera invite a escribir "ALERTA".
- **Seguridad:** el historial de ejecuciones de n8n guarda las claves del nodo "Config Secretos" en cada ítem; pendiente sacarlas y rotar las de MP, Meta y Evolution (espera aprobación en el Centro de Mando).
- **Consumo:** el dueño pidió (19/10) no gastar de más: un agente por vez y dejarle lugar en la sesión.

## Pendientes
- **Sin plantillas pagas de Meta (decisión del dueño, 14/10):** no se crean plantillas porque Meta cobra cada mensaje con plantilla y hoy no hay clientes pagos.
  - Todo lo que manda Vera es gratis: respuestas y tarjetas dentro de las 24 h desde que el cliente escribió.
  - La alerta del lunes también es gratis, pero solo le llega a quien le escribió a Vera en las últimas 24 h. No volver a proponer la plantilla hasta que haya clientes pagos.
- **Clientes:** hoy no hay suscriptos pagos. Prioridad comercial:
  - conseguir las primeras 30 personas que prueben Vera;
  - charlas en centros de jubilados y bibliotecas;
  - mail mensual del Observatorio a medios de Córdoba;
  - propuesta para PyMEs (documento "Propuesta Cyber Mobile para PyMEs" en Claude Docs);
  - contacto con Verisure y Prosegur por LinkedIn (textos ya entregados).
- **OBJETIVO (17/10): 100 clientes pagos al 31/12/2026 y que Cyber Mobile se haga viral.** Plan y trabajo fijo de cada agente en `scripts/OBJETIVO.md`. Hito intermedio: al 15/11, 50 personas que hayan probado Vera y 5 que paguen.
- **Video de bienvenida:** desde el 26/10 n8n ("Enviar Video Vera") lo manda por link desde nuestra web (`/tarjetas/vera-bienvenida.mp4`, 10 s, 2,6 MB). Antes de mandarlo confirma que el link responde y, si no, usa el de Supabase como segundo intento (el 20/10 Supabase se pausó: Meta acepta un link caído y falla después, sin error en n8n). El monitor consulta el link de la web.
- **Bienvenida de Vera:** el número del staff no ve el flujo real. Las pruebas de primer mensaje las hace un número que nunca escribió.
