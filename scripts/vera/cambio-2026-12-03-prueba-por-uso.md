# V52 (03/12): prueba por uso, caso de ejemplo y arreglo de las dos fugas

Aprobado por Germán el 03/12 por chat. Fundamento: `scripts/estrategia/embudo-prueba-gratuita-2026-12-02.md` y `scripts/vera/informe-2026-12-02.md`. Flujo `fFoGJZEQRy0g6Dt1`. Sin datos personales ni claves en este archivo.

## Versiones
- **Publicada: V52, versionId `b3a23fa7-9745-419a-8e65-580ab441f325`.**
- **Anterior (para volver atrás): V51 `196b4cd9-f411-4610-9920-bd655d062c46`.** Se vuelve con `publish_workflow` y ese versionId. Las claves nuevas de Redis (`nc`, `of`, `pp`, `tp`) no molestan a V51.

## 1. Prueba por uso: gratis hasta 5 casos, sin límite de días
- **Contador:** `vera_u.nc` = casos reales analizados. Lo suma `Armar Datos Usuario` con la misma definición de "caso real" de siempre (`casoReal`: adjunto, link, mail, número, @usuario o semáforo; saludos y preguntas no cuentan). El primer caso fija `pi` y `nc = 1`.
- **Régimen por uso** (`Interpretar Estado Suscripcion`): quien nunca tuvo un caso (sin `pi`) o ya tiene `nc`. Hasta el 5.º caso Vera analiza todo. Con `nc` en 5 o más la prueba está agotada y se aplica lo de V50 (`Responder Post Prueba`: contesta dudas, no analiza, da los planes). Campos nuevos en la salida: `regimenUso`, `casosUsados`, `casosRestantes`, `usoAgotado`, `esEjemplo`.
- **Cierre del 5.º caso** (`Preparar Caso` calcula `cierrePrueba`; `HTTP WhatsApp Response` lo agrega al pie; en audio sale como texto aparte desde `Armar Datos Usuario`): una línea ("Con este caso completaste tus 5 casos de prueba…") más los 3 planes con los links de siempre ($5.000, Pack Padres $12.000, Pack Familiar $15.000; sin tocar precios) y cómo activar. Una sola vez (`vera_u.of`). No sale con staff, con acceso gratis vigente, si ya pidió suscribirse, si es activo, con el ejemplo de la bienvenida ni si justo ganó el premio.
- **Al intentar el 6.º caso:** va por `ignorar` a `Responder Post Prueba` (planes con links, sin análisis), como cualquier prueba vencida.
- **Convivencia con lo existente (decisión):**
  - **Legacy:** quien ya tiene `pi` y no tiene `nc` (empezó su prueba de 7 días antes de V52) sigue con las reglas por tiempo de V50, sin cambios: prueba vigente, vencida, aviso del día 7 de las 20 h. Hoy no hay nadie en prueba vigente, así que en la práctica solo quedan las personas ya cortadas, que siguen cortadas.
  - **`cortado` / "NO":** se respeta. Quien dijo que no sigue cortado.
  - **Premio "2 estafas = 1 mes gratis" y referidos (`gh`):** no se tocan. Con `gh` vigente no hay límite de casos ni cierre; los casos se siguen contando en `nc`. Cuando vence `gh`, si ya hizo 5 o más casos, pasa a post-prueba.
  - **El ejemplo de la bienvenida no gasta un caso ni suma al premio** (se reconoce por una frase del texto; ver 2).
  - **Staff:** nunca se cuenta ni recibe ofertas.
  - **Cron de las 20 h (`Calcular Usuarios Dia 7 y 8`):** no manda el aviso del día 7 ni el corte a quien tiene `nc`. El corte del día 8 sigue desconectado.
- **Textos que decían "7 días"** y ya no corresponden: `Armar Mensaje Bienvenida`, `Elegir Toque`, `Responder Post Prueba`, `Pedir Reintento Comprobante`, contexto de la IA en `Interpretar Estado Suscripcion`.

## 2. Caso de ejemplo en la bienvenida (`Armar Mensaje Bienvenida`)
Al final de la bienvenida corta: "Si no tenés nada a mano, probame con este mensaje de ejemplo: copialo y reenviámelo" y un texto de falso Andreani que pide el código de 6 dígitos por WhatsApp. Elegido porque es el patrón que Vera ya resolvió 🔴 en un caso real del 01/12. Sin links, sin números y sin precios. La bienvenida dice "5 casos de prueba gratis… sin límite de días" y mantiene el premio. La IA recibe en su contexto que es el ejemplo y, al analizarlo, aclara en una línea que no gasta ninguno de los 5 casos.

## 3. Las dos fugas
- **(a) `pendiente_pago`:**
  - V49 sigue funcionando: con `pendiente_pago` y prueba no agotada, una pregunta o un caso lo contesta la IA con una línea sobre el comprobante (probado, también para quien nunca tuvo un caso). Con la prueba agotada va a `Responder Post Prueba`.
  - **Toque de las ~20 h a quien pidió suscribirse:** nodos nuevos `Armar Usuario Pago` + `Guardar Usuario Pago` (después de `Guardar Plan Elegido`) marcan `vera_u.pp` aunque la persona nunca haya pasado por la IA (nunca staff). `Elegir Toque` lee los estados con el nodo nuevo `Listar Estados Toque` y, a quien está en `pendiente_pago`, le manda una sola vez (`vera_u.tp`), entre 18 y 22 h desde su último mensaje (dentro de las 24 h, gratis, sin plantilla): "¿Pudiste completar la suscripción? Si te quedó alguna duda, preguntame acá. Y mientras tanto podés usarme: reenviame cualquier mensaje, link o número raro y lo reviso en un minuto." Texto del informe del 02/12.
  - Arreglo colateral: el toque de primer contacto ya no sale a quien está `activo` o `pendiente_pago` (la V46 se lo habría mandado).
- **(b) Botón "Suscribirme":** `¿Enviar Video Bienvenida?` ya no manda video ni bienvenida cuando la acción es `pedir_comprobante`. A una persona nueva le llega un solo mensaje (`Solicitar Comprobante`), con una línea de presentación al principio y una invitación a probarla al final solo si es su primer mensaje.

## Nodos tocados
Código: `Interpretar Estado Suscripcion`, `Preparar Caso`, `Armar Datos Usuario`, `Armar Mensaje Bienvenida`, `Elegir Toque`, `Calcular Usuarios Dia 7 y 8`, `Responder Post Prueba`. Texto: `HTTP WhatsApp Response`, `Solicitar Comprobante`, `Pedir Reintento Comprobante`. Condición: `¿Enviar Video Bienvenida?`. Nuevos (los 3 con `onError: continueRegularOutput`): `Armar Usuario Pago`, `Guardar Usuario Pago`, `Listar Estados Toque`. 218 nodos (antes 215); solo cambió la conexión `Listar Ventanas Toque → Elegir Toque`, que ahora pasa por `Listar Estados Toque`. Se verificó bajando el flujo de n8n y comparándolo con el borrador local.

## Cómo se probó (fuera de n8n, sin mandar ningún WhatsApp)
- **Interpretar V51 contra V52, 720 combinaciones** (6 estados × 10 perfiles de `vera_u` × 12 mensajes: saludo, suscribirse, pack, sí/no, pregunta, link, audio, imagen, documento, "ya pagué", el ejemplo): dan distinto 48, **todas del perfil "30 días desde el primer caso, 3 casos usados"** (antes vencida por tiempo, ahora sigue porque le quedan casos). Dan igual sin `vera_u`, legacy (día 2, 6, 9, con `gh`), 0 casos, 5 casos, 5 casos con `gh`, 4 casos.
- **Ciclo completo de una persona nueva** (Interpretar → Preparar Caso → Armar Datos): saludo (no cuenta), ejemplo (no cuenta, no suma al premio), casos 1 a 5 (`nc` 1..5; cierre solo en el 5.º y marca `of`), 6.º y pregunta posterior (`ignorar`, post-prueba), 5.º que a la vez es la 2.ª 🔴 (premio, sin cierre), 5.º en audio (cierre como texto aparte), 5.º con `pendiente_pago` (sin cierre), `pendiente_pago` sin casos (contesta la IA), legacy con 14 días (sigue vencida) y legacy con 2 días (sin `nc`, sigue por tiempo).
- **Casos reales del historial** (3: el falso Andreani de texto del 01/12, y las capturas del 21/11 y 22/11, todas del staff) **más 4 armados:** `casoReal`, patrón y premio dan igual que V51 en los 7 (0 distintos); `nc` pasa a 1 donde antes se fijaba `pi`.
- **Toque:** 10 perfiles. Salen: primer contacto a 20 h (texto de siempre), `pendiente_pago` con `pp` a 20 y a 19 h (texto de pago). No salen: ya tocado, activo, 5 h, fuera de ventana, con caso, `pendiente_pago` sin `pp`, staff. Sin el nodo de estados el toque funciona como V46.
- **Cron:** con `nc` no sale `preguntar` ni `chequear_corte`; sin `nc` sigue igual.
- **Expresiones de texto** (`Solicitar Comprobante`, `HTTP WhatsApp Response`, `¿Enviar Video Bienvenida?`): evaluadas fuera de n8n con y sin primer contacto y con y sin cierre.
- Limitación: las ejecuciones anteriores al 19/11 ya no están en n8n y todas las reales que quedan son del staff.

## Qué quedó SIN verificar con un caso real
No se pudo hacer una prueba de punta a punta con una persona nueva que nunca escribió (habría que mandar WhatsApp reales). Hace falta un número que nunca haya escrito y revisar en las ejecuciones:
1. **Bienvenida:** video, texto con "5 casos" y el ejemplo; `vera_u.nv`.
2. **Reenviar el ejemplo:** que Vera responda con 🔴, aclare que era un ejemplo, y que `nc` no suba. El 🔴 del ejemplo no se probó con la IA real; si saliera 🟡, solo cambia el semáforo mostrado.
3. **5 casos reales:** `nc` 1 a 5, cierre con planes en el 5.º, `of` marcado; el 6.º recibe `Responder Post Prueba`.
4. **"Quiero suscribirme" como primer mensaje:** un solo mensaje; `pendiente_pago` y `vera_u.pp`; a las ~20 h el toque de pago (`tp`); y que una pregunta intermedia la conteste la IA.
5. **Que Meta acepte el toque de pago** dentro de las 24 h.
Los nodos nuevos y los cambios en ramas que mandan mensajes solos tienen `onError: continueRegularOutput` o están dentro de try/catch, y sin las claves nuevas el comportamiento es el de V51, por eso se publicó igual.

## Pendiente menor
- `Enviar Tarjeta Red` dice "Verificalo en segundos, 7 días gratis" en la tarjeta de caso: no se tocó (es copy, no lógica). Hay que cambiarlo a "probala gratis".
- La web (portada, planes, `/vera`) y `CLAUDE.md` siguen hablando de la prueba de 7 días: hay que alinear el copy (pedido a marketing/seo-guias). En piezas de redes no se dice "gratis" (regla del 20/11).
- Medir: casos por persona, cuántos llegan al 5.º y cuántos pagan después del cierre (`vera_u.nc` y `vera_u.of`).
