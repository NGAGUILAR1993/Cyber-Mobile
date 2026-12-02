# Embudo de Vera: ¿la prueba de 7 días nos hace perder gente? (02/12/2026)

Pregunta de Germán: la gente escribe un primer mensaje, no vuelve, y cuando vuelve el asistente le pide suscribirse sin que lo haya probado. ¿Conviene dejarlo gratis hasta que la gente lo pruebe y encuentre casos?

Fuente: los informes semanales de `scripts/vera/` (21/10, 28/10, 04/11, 11/11, 19/11, 25/11 y 02/12), hechos con el conector de n8n y solo con números agregados. No volví a consultar n8n para este análisis. Convención: **Hecho**, **Inferencia**, **Supuesto**.

## 1. Qué muestran los datos

**Personas nuevas que escribieron a Vera por WhatsApp desde el 14/10 (hecho, informes semanales):**

| Semana | Personas nuevas | Qué pasó |
|---|---|---|
| 14 al 20/10 | 1 | Escribió "Hola" |
| 21 al 27/10 | 1 | Quería colaborar, no usar Vera |
| 28/10 al 03/11 | 0 | |
| 04 al 10/11 | 1 | Escribió 2 mensajes el día 1 y no volvió |
| 11 al 17/11 | 1 | Escribió "Hola" y no volvió |
| 18 al 24/11 | 1 | Escribió "Quiero suscribirme" y preguntó algo del producto; no le contestaron (falla del flujo, ya corregida en parte) |
| 25/11 al 01/12 | 0 | Además, 0 consultas en la web y la extensión |

- Son unas **5 a 6 personas en 7 semanas**. Pagos: **0 desde el 20/10**, y según el informe del 21/10 nunca hubo un pago que pasara a "activo".
- **Ninguna de esas personas vio un precio o un link de pago** (informes del 04/11, 11/11 y 19/11).
- **El acumulado del 21/10:** 62 suscripciones guardadas, 39 cortadas, 20 en prueba, 0 activas. Ese informe explica que casi todas las 39 cortadas **no llegaron a ver el link de pago**: Meta descarta los mensajes fuera de las 24 horas. *Hecho.* El dato es del 21/10 y cuenta claves, no personas.
- **Patrón repetido (informe del 11/11):** las 3 últimas pruebas escribieron solo el día 1 y no volvieron.

## 2. Lo que esto dice sobre tu hipótesis

**Lo que tenés razón:** nadie usa Vera durante los 7 días. Es un hecho: se repite en todas las semanas.

**Lo que los datos no sostienen:** que el límite de 7 días o el pedido de suscripción esté espantando a la gente. Razones:
1. **Nadie vio el pedido de pago antes de irse.** Se fueron sin precio, sin link y, desde el 19/11, sin que corra el reloj de la prueba (la prueba cuenta desde el primer caso).
2. **La mayoría ni siquiera manda un caso.** Escriben "Hola" y no vuelven. Sacar el límite de tiempo no cambia eso.
3. **El problema grande está arriba:** entra cerca de 1 persona por semana. Aunque todas se activaran, el volumen es demasiado chico para concluir nada.

**Inferencia:** hoy no sabemos si a la gente "le gusta" Vera, porque casi nadie la usó. No tenemos una muestra de aprobación, ni a favor ni en contra. Lo que sí hay: el comentario público de Carlos Bazzana (Ejército, ciberdefensa) en LinkedIn, y un comercio que preguntó algo concreto del producto (y no se le contestó).

## 3. Dónde se pierde la gente, en orden de impacto

1. **No llega nadie** (≈1 por semana). Las campañas de radios y prensa del 30/11 no trajeron a nadie en 2 días.
2. **Quien llega no manda un caso.** No tiene nada raro a mano en ese momento, o no entiende qué mandar.
3. **No se le puede volver a escribir.** Pasadas las 24 horas, sin plantilla paga, Vera no puede hablarle. Decisión del dueño del 14/10: no usar plantillas.
4. **Fugas del flujo ya conocidas** (informe del 02/12): quien aprieta "Suscribirme" recibe dos mensajes que se contradicen, y a quien pidió pagar y no mandó el comprobante nadie le escribe.

## 4. Qué cambiaría y por qué

**Una amenaza llega cuando llega.** *Inferencia.* El valor de Vera aparece cuando a la persona le entra un mensaje raro, y eso no pasa justo en la semana de prueba. Un reloj de 7 días es una mala medida para un servicio que se usa por eventos.

| # | Cambio | Qué resuelve | Riesgo / costo |
|---|---|---|---|
| 1 | **Prueba por uso, no por tiempo:** gratis hasta 5 casos analizados (sin límite de días), y recién ahí se ofrece el plan | Quita el reloj. La persona paga cuando ya vio el valor | Bajo: casi nadie usa Vera hoy. Costo por consulta *sin medir* (se usó US$0,01 provisorio) |
| 2 | **Un caso de ejemplo en la bienvenida:** "Si no tenés nada a mano, probame con este mensaje de ejemplo" y Vera lo analiza | La persona ve el semáforo en el primer minuto sin esperar a una estafa real | Bajo. Requiere texto nuevo y probarlo con un número que nunca escribió |
| 3 | **Arreglar las dos fugas del flujo** (contestar al que pidió pagar; un solo mensaje en "Suscribirme") | Las personas con intención de pagar no se pierden | Bajo a medio, ya diagnosticado |
| 4 | **Canal de WhatsApp de Vera** para las alertas semanales | Un punto de contacto sin límite de 24 horas ni plantillas | Bajo. Es un canal de difusión, no un chat |
| 5 | **Pedir un mail opcional** en el primer caso, para avisos | Una segunda vía de contacto | Medio: datos personales y política de privacidad (revisión legal pendiente) |
| 6 | **Prueba concentrada con 30 personas reales** durante 14 días (ver abajo) | Obtiene por fin una muestra de aprobación | Costo en tiempo de Germán |

### Prueba concentrada ("primeros 30")
No esperar a que lleguen por redes: llevar a 30 personas a Vera con un primer caso guiado. Fuentes: tu entorno, los asociados de las primeras entidades del piloto, quienes escriben por LinkedIn. Para cada una, un mensaje personal con el link `/vera?o=<origen>` y la consigna: "reenviame el último mensaje raro que te llegó". Medir:
- cuántas mandan un caso (activación);
- cuántas vuelven con un segundo caso en 14 días (retención);
- qué dicen de la respuesta (aprobación).
Meta: **al menos 15 con un caso y 5 con un segundo caso**. Si no se logra con personas conocidas, el problema es el producto o la propuesta, no el alcance.

## 5. Lo que no sabemos
- El costo real por consulta y lo que cobra Meta después de las primeras 1.000 conversaciones gratis por mes (pendiente: captura del Billing Hub).
- Cuántos de los 39 "cortados" del 21/10 eran personas reales y no pruebas internas.
- Cuántos clics trae cada origen del link corto (no se pueden leer desde acá).
- Si en las semanas de septiembre y octubre entraron más personas. Los informes empiezan el 14/10.

## 6. Cómo se conecta con Asteroid/Háblalo
Háblalo es gratis para la persona y paga la organización (ver `caso-asteroid-hablalo-2026-12-02.md`). La idea de dejar a Vera gratis hasta que la gente la pruebe es coherente con ese modelo, siempre que exista un comprador alternativo: la entidad. Si no hay entidades que paguen, gratis sin límite no se sostiene.

## 7. Orden sugerido
1. Esta semana: aprobar los cambios 1 y 2 (prueba por uso y caso de ejemplo) y el arreglo de las dos fugas. Los hace `vera-n8n` con un número que nunca escribió.
2. Esta semana: empezar la prueba de los primeros 30, en paralelo.
3. Hasta el 15/01: medir y decidir, junto con el resultado del piloto B2B, si Vera pasa a ser gratis para la persona.
