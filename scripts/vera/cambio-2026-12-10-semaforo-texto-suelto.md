# V55 (10/12): sin caso no hay semáforo, y el texto suelto que acompaña una imagen no se contesta aparte

Bug reportado por Germán el 10/12. Flujo `fFoGJZEQRy0g6Dt1`. Sin datos personales ni claves en este archivo.

## Versiones
- **Publicada: V55, versionId `c4001b27-c4d1-4bda-af8f-7dd363857fb9`** (10/12).
- **Para volver atrás: V54c `b8fffa71-d4e2-4e02-9ebc-d5f7968f2eca`** (la que estaba publicada hoy; "5 análisis antes de pagar en pago y toque"). Se vuelve con `publish_workflow` y ese versionId. Más atrás: V54 `beda134f-c860-44b2-953b-04f5251e9396`, V53 `8850a622-2c40-4db5-aa55-981aec8a2db6`.
- Ojo: V54 y V54c (10/12, tarea aprobada en el panel `2026-12-09-vera-5-gratis-en-pago`) no estaban anotadas en el repo; `CLAUDE.md` todavía dice V53.

## Qué pasó (ejecuciones 12302 y 12303, 10/12 ~15:02 AR, número del staff)
- La persona reenvió una imagen (falso Mercado Pago regalando $5.000) y 1,2 s después escribió "Es real?" en otro mensaje.
- Las dos ejecuciones corrieron en paralelo por el mismo camino (IA). El texto se contestó en 4 s; la imagen tardó ~20 s (herramienta `analizar_imagen`), así que el texto salió primero.
- Al texto la IA le puso **🟢 "No veo señales de estafa"** y en la misma respuesta pidió el link/captura: semáforo verde sin haber analizado nada. Después llegó el 🔴 correcto de la imagen.
- Efecto colateral: con el 🟢, `Preparar Caso`/`Armar Datos Usuario` lo cuentan como **caso real** (la regla de caso real acepta cualquier semáforo). En alguien que no es staff habría gastado uno de los 5 casos de la prueba.

## Qué se cambió (3 partes, mínimo y sin tocar los nodos existentes salvo el prompt)
1. **Prompt (`AI Agent`, parámetro `text`):** después de `SEMAFORO_OBLIGATORIO` se agregó `SIN_CASO_SIN_SEMAFORO`: si el mensaje no trae nada concreto ("¿es real?", "¿es estafa?", "¿esto?", "mirá esto", sin link, captura, archivo, audio, número, CBU, mail, texto del mensaje ni relato), no hubo análisis: prohibido cualquier semáforo, sobre todo 🟢; responde "Mandame lo que querés que revise: el link, la captura o el mensaje, y te digo si es estafa." 🟢 solo cuando revisó algo concreto y salió limpio. El resto del texto quedó idéntico (verificado con diff contra el flujo).
2. **Nodo nuevo `Control Semáforo Sin Caso` (Code) entre `AI Agent` y `Preparar Caso`:** red de seguridad por si la IA igual pone 🟢. Si el mensaje es de texto, de 80 caracteres o menos, sin link, dominio, mail, número (6+ dígitos) ni @usuario, la respuesta tiene una línea que empieza con 🟢 **y** pide el material (link, captura, mensaje, CBU, número, archivo…), la respuesta se reemplaza por la frase neutra (sin semáforo) y marca `sinCaso: true`. Nunca toca 🔴 ni 🟡, ni audios, imágenes o documentos. Como la respuesta queda sin semáforo, no cuenta como caso de la prueba, no suma al premio ni va al Observatorio. `Preparar Caso` no se modificó (lee `$json.output`, que ahora viene de este nodo).
3. **Texto corto que acompaña un adjunto (nodos nuevos, entre `Leer Base64 Cache` y `Chequear Bloqueado`):**
   - `Marcar Media Reciente` (Redis set): si el mensaje es imagen, documento, video o audio, guarda `mediareciente:<número>` = hora, con vencimiento de 90 s. Los textos escriben en `mediareciente:ninguno` (inofensivo, mismo truco que `Guardar Ultimo Documento`).
   - `Leer Media Reciente` (Redis get) y `¿Texto Tras Media?` (IF): si el mensaje es texto de 60 caracteres o menos, sin link/dominio/mail/número/@usuario, y la misma persona mandó un adjunto hace menos de 90 s que todavía no se respondió, **el texto se descarta en silencio** (rama verdadera sin conexión). Si no, sigue a `Chequear Bloqueado` como antes.
   - `Limpiar Media Reciente` (Redis delete), colgado de `Preparar Caso`: cuando la IA ya respondió el adjunto, borra la marca. Así una repregunta corta después de recibir el análisis ("¿y qué hago?") se contesta normal.
   - El texto descartado no pasa por la IA, ni por `Armar Datos Usuario` (no cuenta caso ni premio), ni por el toque ni por `Guardar Ventana 24h` (la ventana ya la renovó el adjunto un segundo antes).
   - Nota técnica: en este flujo los nodos Redis "get" reemplazan el item (salen solo con su propiedad), por eso las claves y la condición leen todo de `$('Prepare Payload')`.

Nodos: 225 (antes 220): 4 Redis/IF del punto 3 y el Code del punto 2. Conexiones cambiadas: `Leer Base64 Cache → Marcar Media Reciente → Leer Media Reciente → ¿Texto Tras Media? (falso) → Chequear Bloqueado`; `AI Agent → Control Semáforo Sin Caso → Preparar Caso`; `Preparar Caso → Limpiar Media Reciente` (rama extra, sin salida).

## Cómo se probó (fuera de n8n, sin mandar ningún WhatsApp)
- **Control del semáforo + `Preparar Caso` de V54c, 13 casos** (6 tomados de ejecuciones reales del 30/11 al 10/12, con los datos reemplazados por ejemplos; 7 armados). Dan distinto **2 de 13**, los dos buscados: el "Es real?" real del 10/12 (🟢 → neutro, deja de contar como caso) y un "¿esto es estafa?" armado con 🟢 que pide captura. Dan igual: imagen 🔴 (3 reales), link limpio 🟢 real (sigue 🟢 y cuenta caso), link 🟡 real, relato corto 🔴 que pide captura, relato corto 🟢 sin pedir nada, respuesta ya neutra, saludo, audio y número suelto. El premio (`premio.rojo`) dio igual en los 13.
- **Condición `¿Texto Tras Media?`, 10 casos:** se descarta "Es real?" 1 s después de una imagen y "esto?" 60 s después de un audio. No se descarta: 95 s después, sin adjunto reciente, un link, un número de teléfono o un relato largo después de la imagen, la imagen misma, un audio después de la imagen y un mensaje vacío. 10/10.
- **Clave de la marca:** imagen, documento, audio y video escriben la clave de la persona; texto y sticker escriben `ninguno`.
- Validación de los nodos nuevos con el validador de n8n y diff del flujo publicado contra los archivos locales (prompt, código y condición idénticos; `Preparar Caso` sin cambios).
- No se ejecutó el flujo real: dispararía WhatsApp y Redis de producción.

## Qué queda para verificar con el próximo mensaje real
1. Mandar una imagen y enseguida "es real?": tiene que llegar **una sola** respuesta (la de la imagen). En la ejecución del texto, `¿Texto Tras Media?` sale por la rama verdadera y termina ahí.
2. Mandar "es real?" solo (sin adjunto): respuesta sin semáforo pidiendo el link, la captura o el mensaje. Si la IA igual pone 🟢, `Control Semáforo Sin Caso` debe mostrar `sinCaso: true`.
3. Después de recibir el análisis de una imagen, escribir "¿y qué hago?": se tiene que contestar normal (la marca se borró en `Limpiar Media Reciente`).
4. Un link limpio sigue dando 🟢 y contando caso.

## Límites conocidos
- Si el texto llega **antes** que la imagen (WhatsApp a veces los entrega al revés), el texto se contesta con la frase neutra y después llega el análisis de la imagen: dos mensajes, pero ya sin el verde falso.
- Si las dos ejecuciones arrancan casi al mismo tiempo (menos de ~0,1 s de diferencia), el texto puede no ver la marca todavía.
- Cuando la persona ya agotó la prueba, el adjunto va a `Responder Post Prueba` (sin IA) y la marca no se borra a mano: vence sola a los 90 s.
- La memoria de chat (Redis Chat Memory) guarda lo que dijo la IA antes del control; si el control cambió un 🟢, en la memoria queda la versión original. No afecta lo que recibe la persona.
- Visto al pasar, sin tocar: `Guardar Ultimo Documento`, `Descargar Doc Si Aplica` y `Chequear Bloqueado` usan `$json.messageType`/`$json.numeroReal`, pero a esa altura el item viene de un nodo Redis que lo reemplaza, así que esos campos llegan vacíos (el bloqueo por número y el caché de documentos probablemente no funcionan). Revisar aparte.
