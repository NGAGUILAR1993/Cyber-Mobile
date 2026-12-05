<!-- Movido tal cual desde CLAUDE.md (líneas 75-96) el 02/12/2026. Plan de redes nuevo y grilla vieja. -->

## Plan de redes nuevo (aprobado por el dueño el 16/10)
- Plan completo en `scripts/redes/PLAN-2026-10.md` (diagnóstico, grilla nueva, interacción diaria, perfil, medición a los 7 y 14 días).
- **Estilo nuevo:** fondo claro, chats de WhatsApp en modo claro, notas blancas arriba, Vera respondiendo con el semáforo dentro del chat y cierre "Mandale este video a tu vieja". Se dejan las placas oscuras de alerta. Primer reel: `redes/2026-10-16/reel-pov-mama/`. TikTok ya usa este estilo.
- **Plantillas del estilo claro:** `scripts/redes/estilo-claro/` (carrusel juego "5 trampas" y reel POV).
- **Propuesta diaria para aprobar (pedido del dueño, 09/11):** el dueño se cansó de recibir piezas terminadas de baja calidad "por cumplir". Nuevo proceso: la tarea "Redes: propuesta diaria para aprobar" (`trig_01Rj7Ey2o5mu6tTTyfwTUaw5`, 07:12 AR, **en esta sesión** session_01Fx8nG8n9zT2oynar78L9kM) le encarga al agente redes **solo la PROPUESTA** (concepto + gancho + mock visual Ultra HD o storyboard + texto de IG + por qué sumaría seguidores), la revisa con vara alta y se la manda a Germán **acá y por mail** antes de las 9. **No se produce ni publica nada sin su OK.** Con su aprobación recién se produce la pieza final (en `redes/<fecha>/`); los mocks van a `scripts/redes/propuestas/<fecha>/`. Quedaron apagadas la producción automática "Redes diario" (06:40) y el mail de la pieza terminada (11:22).
- **Por qué:** `scripts/redes/generar.mjs` tiene piezas fijas que se repiten (por ejemplo, "IA general vs Vera" sale igual cada dos sábados; el 17/10 se repitió). Queda solo como respaldo.

## Grilla de redes vieja (`scripts/redes/generar.mjs`, guía en `scripts/redes/GUIA.md`)
| Día | Pieza | Hora |
|---|---|---|
| Lun | Reel "Se lo mandé a Vera" (caso real) + historia de la alerta de la semana | 20:00 |
| Mar | Carrusel "Radar del Observatorio" | 19:30 |
| Mié | Reel "¿Estafa o real?" + historia con encuesta | 20:00 |
| Jue | Historia de planes | 13:00 |
| Vie | Reel "Vera te enseña" / "IA general vs Vera" (semana por medio) | 20:00 |
| Sáb | Carrusel "IA general vs Vera" / "Guardalo para tu familia" + historia de preguntas | 12:00 |
| Dom | Libre | |

- Si `redes/<fecha>/textos.json` ya existe, la pieza automática de ese día no se genera. Sirve para cargar piezas especiales. **Ojo (18/11):** el 17/11 el generador automático borró las subcarpetas `redes/<fecha>/comparacion*/` porque hacía `rmSync` de todo el día. Ya no borra carpetas (solo los archivos de la pieza automática), pero las piezas especiales conviene guardarlas en subcarpetas y avisar si algo desaparece (se recupera del historial de git: commit `4d82ffc`).
- `--caso <id>` arma un reel "Se lo mandé a Vera" con un caso puntual de `scripts/redes/casos.json`. Las capturas van en `scripts/redes/casos/`, siempre con los datos personales tapados.
- Los videos especiales se suben a `redes/<fecha>/<nombre>/` para poder mandar el link por mail. Los archivos de más de ~7 MB no se adjuntan: se mandan links a la web y a GitHub.
