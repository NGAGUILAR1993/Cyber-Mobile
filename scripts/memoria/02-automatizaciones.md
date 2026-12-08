<!-- Movido tal cual desde CLAUDE.md (líneas 56-74) el 02/12/2026. Automatizaciones (qué corre solo). -->

## Automatizaciones (qué corre solo)
| Qué | Dónde | Cuándo |
|---|---|---|
| Alerta semanal (tarjeta del #1 del ranking, armada en el momento por `api/tarjeta.js`; flyer de GitHub de respaldo) a suscriptos + staff por WhatsApp | n8n, nodo "Trigger Alerta Lunes 19hs" → "Enviar Alerta WhatsApp" | Lunes 19:00 AR |
| Flyer de la alerta semanal (`redes/alerta-semanal/`, hoy solo respaldo e historia de Instagram) | `alerta-semanal.yml` (lunes) + respaldo en `redes.yml` | Lunes a la mañana |
| **Propuesta diaria de redes para aprobar** (concepto + mock visual + texto; se le manda a Germán ACÁ y por mail antes de las 9; NO se produce ni publica sin su OK) — pedido del dueño 09/11 | Tarea programada "Redes: propuesta diaria para aprobar" `trig_01Rj7Ey2o5mu6tTTyfwTUaw5`, **en esta sesión** (session_01Fx8nG8n9zT2oynar78L9kM) | Todos los días 07:12 AR |
| ~~Pieza diaria `redes.yml` (08:15) y mail de la pieza del día (11:22)~~ | **Apagados el 09/11** (`trig_0169854CEhxh1PpEPSUtiaKE` y `trig_01TVTmoHNQKmXc4Nj2dH8cyo` en `enabled:false`): reemplazados por la propuesta para aprobar | — |
| Control de la alerta del lunes (revisa en n8n, reenvía si falló, manda mail) | Routine "Control alerta semanal (martes 12 h)", ligada a la sesión original | Martes 11:52 AR |
| Monitor de caídas (sitio, agente, n8n, Evolution y el video de bienvenida en Supabase; mail solo si cambia el estado) | `monitor.yml` | Cada 30 min (GitHub suele atrasarlo) |
| Controles de seguridad | `seguridad.yml` | Cada push a main y cada PR |
| Mail a cybermobile.ai@gmail.com cada vez que sale una tarjeta de la red (tipo, señales, imagen; cliente con los últimos 4 dígitos) | n8n, "Preparar Mail Tarjeta" → "Mail Tarjeta Enviada" (SMTP de info@cybermobile.com.ar) | Cada tarjeta |
| Mail con el resumen de la alerta del lunes (a cuántos salió, fallos, tarjeta) | n8n, "Preparar Mail Alerta" → "Mail Alerta Enviada" | Lunes, después del envío |
| Video de TikTok "¿Estafa o real?" (genera, publica en la web, prepara la subida a TikTok y avisa por mail) | Tarea programada "TikTok automático", ligada a la sesión original (así tiene Gmail y Higgsfield) | Lun, mié y vie 18:10 AR (**apagada desde el 30/10**, ver 04-tiktok.md) |
| ~~"Redes diario" (06:40, producía y publicaba la pieza sola)~~ → **reemplazada el 09/11 por la "Propuesta diaria para aprobar"** (fila de arriba): redes propone, Germán aprueba, recién ahí se produce | — | — |
| Equipo: UNA tarea por día con UN agente (mar y jue, la guía SEO), con registro en el Centro de Mando. Pedido del dueño 19/10: gastar poco y dejarle lugar | Tarea programada "Equipo: una tarea por día" (las de SEO, comercial y relaciones quedaron pausadas) | Lun a vie 08:10 AR |
| Envío de la alerta por GitHub (solo respaldo **manual**) | `alerta-envio.yml` | A mano (requiere los secretos EVOLUTION_APIKEY y ALERTA_DESTINOS, hoy no cargados) |

Los horarios automáticos de GitHub se atrasan mucho en este repo: el monitor corre cada ~8 h en lugar de cada 30 min. No confiar en ellos para envíos a hora exacta: lo exacto va en n8n.
