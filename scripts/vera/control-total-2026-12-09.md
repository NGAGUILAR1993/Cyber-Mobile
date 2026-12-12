# Control total de Vera, 09/12/2026 (solo lectura)

Pedido de Germán: auditar Vera de punta a punta. Se leyeron ejecuciones y código publicado vía el conector de n8n. No se editó ni publicó nada, no se escribió en Redis, no se mandó ningún mensaje. Sin claves ni datos personales: números solo con los últimos 4 dígitos y personas sin nombre.

## Resumen (10 líneas)
1. En 14 días (25/11 al 09/12) el flujo principal tuvo 378 ejecuciones: 376 éxitos y 2 errores (pruebas manuales del 25/11, ya corregidas). Pero solo 8 fueron mensajes de personas: 5 de Germán, 1 de staff y 2 de personas externas. Casi no hay uso real, y de esas 2 personas ninguna volvió.
2. Los 6 veredictos de análisis que dio Vera fueron correctos en lo esencial, con una excepción grave de forma: el link que Vera muestra puede no ser el que mandó la persona (ejecución 12007, el link difiere en los últimos caracteres).
3. Las dos personas externas fueron mal atendidas por diseño: una pidió suscribirse como primer mensaje y recibió el link sin explicación; la otra (prueba vieja) mandó un link legítimo y recibió "tu prueba de 5 análisis terminó" (texto falso, corregido hoy en V53) y ningún veredicto.
4. Hoy 09/12 a las 10:00 (AR) alguien disparó a mano una promo ("7 días gratis hasta el 16/12") a esas dos personas. Meta aceptó los dos envíos y uno ya figura FAILED: estaban fuera de la ventana de 24 h. La promesa de "7 días" tampoco coincide con las reglas del flujo.
5. El cobro automático no funciona: el flujo de Mercado Pago nunca se ejecutó, su monto mínimo ($10.000) ignoraría el plan de $5.000 y los links son fijos (sin referencia al número). Todo pago depende de que Gemini lea una captura.
6. Los mails de n8n siguen caídos (Connection timeout verificado en la alerta del lunes y en el Observatorio) y n8n los marca como "éxito". No hay ningún canal de alerta de errores.
7. Los envíos "ok" son solo "aceptado por Evolution": los fallos de entrega llegan como webhook `messages.update` y el filtro de entrada los descarta.
8. Las claves siguen en texto plano en "Config Secretos" y se copian a la salida de casi cada nodo; además el token de Meta viaja en cada webhook de Evolution y queda en el historial.
9. Defectos nuevos: el patrón de campaña `arca` coincide con "marcaron" y etiqueta casi todo link como "organismo"; un caso con imagen gasta uno de los 5 casos aunque la IA falle; en pendiente_pago una imagen se toma como comprobante.
10. Descartado: el regex "500 mil" ya está bien (V51). Search Console falla desde hoy (credencial de Google revocada). Agente Web, MP y formulario de servicios: 0 ejecuciones en el período.

## 1. Conteo de ejecuciones (25/11 al 09/12)

| Flujo | Total | Éxito | Error | Notas |
|---|---|---|---|---|
| Principal `fFoGJZEQRy0g6Dt1` (publicado V53, `8850a622`) | 378 | 376 | 2 | 9 webhook, 1 integrada (promo), 16 manuales (25/11), 352 programadas |
| Observatorio `Gx0TbShbtwlKauw1` | 28 | 28 | 0 | 2 por día, commit a GitHub correcto; el mail interno falla en silencio (12249) |
| Search Console `YqLyvQ9Lu0Asqu5H` | 11 | 10 | 1 | error 12261 del 09/12 |
| Agente Web `0aS6mTcVuymtAtmp` | 0 | 0 | 0 | sin uso en el período |
| Notificaciones MP `SYGmCSiIzwn9CeQr` | 0 | 0 | 0 | ninguna ejecución retenida, nunca |
| Formulario Servicios `CDek9W3fgPumhNl2` | 0 | 0 | 0 | nadie lo usó, o no llega |

Por nodo, todo el volumen está en `Trigger Toque Ventana 24h` (cada hora, ~336 corridas de 0,1 a 0,5 s, casi todas sin enviar nada), el cron de las 20 h (15 corridas) y el de los lunes (2). Los pocos nodos que enviaron: `Enviar Toque` (12117, a una persona), `Enviar Alerta WhatsApp` (12216, 7 de 7 aceptados) y `Enviar Promo Lote` (12264).

### Causa de cada error
- **Ejecuciones 11857 y 11858 (manuales, 25/11 22:54):** el nodo `Pedir Reintento Comprobante` tenía un error de sintaxis de expresión ("invalid syntax") en el borrador de V50 (saltos de línea mezclados). Se corrigió en V50b; no es un error de producción.
- **Ejecución 12261 (Search Console, 09/12):** el nodo "Por día (28 días)" falla con "The credential 'Google account' needs to be reconnected": Google revocó o venció el refresh token. Hay que reconectar la credencial (supongo que vence cada 7 días por tener la app de Google en modo prueba; no verificado).
- **"Éxitos" que ocultan fallos (los más importantes):** el nodo de mail devuelve `{"error":"Connection timeout"}` y la ejecución sigue en `success` (12216: 120 segundos de espera inútil; 12249). Es la caída de SMTP en Railway desde el 09/11.

## 2. Respuestas de Vera a personas (8 mensajes, webhook)

| Ejecución | Quién | Qué mandó | Respuesta | Evaluación |
|---|---|---|---|---|
| 11893 (26/11) | Germán | mail de "ARCA" (imagen) | 🔴 correcto: remitente real distinto de arca.gob.ar | Correcto. Los 3 links de "leelo" eran de tavily.com y ANSES (antes de V51). |
| 11999 (30/11) | Germán | tienda `topperoutlet` | 🟡 por 1 de 93 motores | Plausible. Falta la antigüedad del dominio (RDAP no aparece). Patrón guardado `suplantacion_organismo`: incorrecto (ver H6). |
| 12007 (30/11) | Germán | link de rastreo emBlue | 🟢 sin reportes | **El link que Vera muestra tiene otro final (`...vac4sos` en vez de `...vacunas`)**: el modelo reescribió el link (ver H5). Destino sin analizar aparte. |
| 12036 (01/12) | Germán | "Andreani pide el código" | 🔴 correcto | Correcto. Afirma "no encontré denuncias del número": no se puede comprobar que la consulta funcionó. |
| 12119 (04/12) | Germán | captura de cuenta robada | 🔴 correcto | Correcto, pero `patronDetectado = ninguno` (no cuenta en campañas ni tarjeta). |
| 12209 (07/12) | staff | mail "citación judicial" | 🔴 correcto | Correcto. Los 3 links de lectura son de falsos llamados de ANSES: poco relacionados. |
| 12095 (03/12) | externa …7326 | "Quiero suscribirme" (primer mensaje) | link de pago, sin explicación | Sin veredicto, sin bienvenida (confirma H2). |
| 12105 (03/12) | externa …0266 | link jumbo.com.ar | "tu prueba gratis de 5 análisis ya terminó" + planes | Sin veredicto; texto falso para quien tuvo la prueba de 7 días (confirma H3, corregido en V53). |

Resultado: 0 respuestas vacías, 0 errores de IA. Incorrectas o con problema: 1 (link alterado), 2 sin veredicto por diseño con texto o contexto malo, 3 con patrón mal guardado.

## 3. Recorrido de punta a punta

| Tramo | Estado | Cómo se verificó | Qué falla |
|---|---|---|---|
| Recepción (`Webhook`, responde de inmediato) | Funciona | 9 ejecuciones de webhook | El payload trae el token de Meta en el campo `apikey` (H10). |
| `Filter Inbound` | Funciona, con un costo | 12265 (messages.update cortado) | Descarta los estados de entrega, incluido FAILED (H8). |
| Duplicados (`Chequear/Marcar Mensaje Procesado`) | Funciona (no probado con duplicado real) | conexiones y código | — |
| Estado (`Interpretar Estado Suscripcion`) | Funciona | 12095, 12105, 12209 | Ver H2, H3. Staff correcto (12209). |
| Estados prueba, pendiente, pendiente_pago, cortado, activo, staff | Probados prueba por uso (12095), vencida (12105), staff (12209). Activo, cortado y gh: solo por código | código | `pendiente_pago` + imagen = comprobante (H1). |
| Tipos de mensaje | Texto, link, imagen: verificados en ejecuciones. CBU, teléfono, mail, audio, documento/APK, perfil: sin ejecución en 14 días, solo por código | código de las herramientas | Sin evidencia de fallos, sin prueba real. |
| Herramientas | ver sección 4 | | |
| Respuesta y envío (`HTTP WhatsApp Response`) | Funciona | 11999, 12007, 12209 | Sin reintento ni control de entrega (H8). |
| Registro (`Redis Save`, `Preparar Caso`) | Funciona | casoJSON en 11893 a 12209 | Patrón mal asignado (H6); cuenta casos fallidos (H7). |
| Observatorio (`Reportar al Observatorio`) | Funciona por código | mapeo en el nodo | No se vio ejecución con 🔴/🟡 de personas reales en el período. |
| Toque 18 a 22 h | Funciona | 12117 (toque a pendiente_pago enviado) | — |
| Alerta del lunes | Envía | 12216: 7 de 7 aceptados | Entrega real desconocida; el mail de resultado falla. |
| Cron 20 h | Corre sin enviar | 15 corridas de menos de 1 s | Corte del día 8 desconectado (por diseño). |

## 4. Herramientas, una por una

| Herramienta | ¿Se usa? | ¿Responde? | Errores o cuota | Qué pasa si falla |
|---|---|---|---|---|
| VirusTotal (link, IP, documento) | Sí (11999, 12007) | Sí, 93 motores | Sin 429 en el período | Si da 429: 🟡 "LINK SIN VERIFICAR"; si falla: 🔴 "ERROR TÉCNICO" con enlace a VT. Honesto. |
| Resolvedor de Cloudflare y PhishStats | Sí (se ve "no lo bloquea" en 11999 y 12007) | Sí desde Railway | — | Con try/catch: queda como V42. |
| RDAP (antigüedad) | Sí | Sin dato visible en 11999 | — | Sin edad: "no pude averiguar la antigüedad". |
| Gemini (agente `gemini-2.5-flash`, herramientas `gemini-flash-latest`) | Sí | Sí, 9.311 tokens de entrada en 12209 | Sin errores | El agente tiene reintento y `continueRegularOutput`: si falla, sale "No se pudo procesar la solicitud." Visión, audio y comprobantes: alias `latest` puede cambiar solo (supongo). |
| Tavily (clave "dev") | Sí (teléfono, CBU, redes, imagen) | Sin errores visibles | Posible límite del plan dev, no medido | Teléfono y CBU dicen "no se pudo consultar" en vez de "sin denuncias". Bien resuelto. |
| XposedOrNot (mails filtrados) | Por código | sin ejecución | — | sin dato |
| AbuseIPDB | Por código | sin ejecución | — | sin dato |
| Evolution / Meta | Sí | Envía y devuelve PENDING | FAILED en 12265 fuera de ventana de 24 h | No hay reintento ni registro del fallo. |
| ElevenLabs (respuestas a audios) | Por código | sin audios en 14 días | sin dato | Si falla, cae a texto. `ELEVENLABS_VOICE_ID` vacío: usa una voz por defecto. |
| Redis | Sí | Sí | — | Lecturas con `alwaysOutputData`. Sin lecturas directas por no tener acceso. |
| Mercado Pago (links fijos, webhook de pagos) | Solo links | El webhook nunca se ejecutó | — | Ver H4. |
| SMTP / mails | Intentan enviar | **No** | Connection timeout | Silencioso (H9). |
| Agente web (`api/agente` → n8n `cm-agente-web`) | Sin ejecuciones | No verificado | — | No se probó (consumiría cupo y Redis). Sus herramientas son copias más viejas que las de WhatsApp (sin los cambios de V39b a V51). |

## 5. Hallazgos por gravedad

Marcado: [V] verificado con ejecución o nodo, [S] lo supongo.

### A. Pierde clientes o dinero

**H1. Imagen en `pendiente_pago`, `cortado` o prueba vencida = comprobante de pago. [V por código, `Interpretar Estado Suscripcion`]**
Confirmado el defecto (a). En `pendiente_pago`, con casos de prueba disponibles, una captura de un mensaje sospechoso va a `verificar_comprobante`. Gemini no la reconoce como pago y la persona recibe "No logré leer bien la captura" con los datos de pago, no un análisis. Causa: la línea `if (messageType === 'imageMessage') accionSuscripcion = 'verificar_comprobante'` va antes de mirar si la persona todavía puede usar la prueba.
Arreglo: en la rama `pendiente_pago`, si `_puedeSeguir` es verdadero, mandar la imagen a la IA (`continuar`) y agregar el recordatorio de comprobante en el contexto; dejar `verificar_comprobante` solo si la IA ve un comprobante (o preguntar "¿es el comprobante o un caso para revisar?"). Riesgo: medio; hay que probar con un comprobante real para no romper la activación.

**H2. "Quiero suscribirme" como primer mensaje: link de pago sin explicación ni los 5 análisis. [V, 12095 y 12117]**
Confirmado (b). La persona recibió datos de pago y "Mientras tanto podés probarme", sin decir qué es Vera ni que tiene 5 casos gratis. No se creó la ficha de bienvenida (`vera_u` solo tenía `pp` y `tp`). Recibió el toque de las 18 h y no respondió. 6 días después recibió la promo manual (ver "Otros"). Es el cliente más cercano a pagar en 14 días y se perdió.
Arreglo: en `Solicitar Comprobante`, cuando `esPrimerMensaje` es verdadero, anteponer 2 líneas (qué es Vera, "tenés 5 casos gratis mientras activás") y mandar la bienvenida. Riesgo: bajo.

**H3. Prueba vieja de 7 días: bloqueo duro sin veredicto, y texto falso (corregido hoy). [V, 12105 y código de V53]**
Quien tiene `pi` y no `nc` (empezó antes del 03/12) pasa a vencida el día 8 sin límite de casos. En 12105 la persona (primer contacto 06/10, "día 59") mandó un link de un supermercado y no recibió veredicto. El texto "tu prueba gratis de 5 análisis ya terminó" era falso; V53 (publicada hoy 09:46 AR) lo corrige. Queda la decisión de fondo: hay personas del embudo de octubre que nunca vuelven a tener un análisis sin pagar.
Arreglo (decisión de Germán): migrarlas al régimen por uso dándoles `nc: 0` (5 casos) una vez. Se hace con una escritura en Redis, no hecha acá. Riesgo: bajo.

**H4. El cobro por Mercado Pago no está automatizado. [V, flujo `SYGmCSiIzwn9CeQr` y 12095]**
(1) El flujo de notificaciones nunca se ejecutó. (2) `Config MP` tiene `MP_MONTO = 10000` y descarta pagos menores al 90%: un pago de $5.000 (plan Individual) queda ignorado. (3) Exige `external_reference` con el número de WhatsApp, pero los links son fijos (`mpago.la/...`) y no la llevan. (4) Solo mira `topic=payment`, no los eventos de suscripción. La activación depende de `Verificar Comprobante Gemini`, que valida una captura con un modelo: [S] una captura falsa bien hecha podría activar la cuenta, y una captura buena mal leída pierde al cliente. Además `MONTO = 5000` fijo acepta como "individual" a quien paga $5.000 aunque haya pedido un pack.
Arreglo: consultar la API de Mercado Pago (preapproval/payments) por el email o monto antes de activar, o al menos confirmar a mano en la bandeja de Mercado Pago los primeros pagos; bajar `MP_MONTO` a 4.500 y mirar `subscription_authorized_payment`. Riesgo: medio-alto; toca cobros, probar con un pago real de monto mínimo.

### B. Da un veredicto equivocado o engañoso

**H5. El link que Vera muestra puede diferir del que mandó la persona. [V, 12007]**
En 12007 el link de entrada termina en `...YWN1bmFz` (vacunas) y el que Vera analizó y devolvió termina en `...YWM0c29z` (vac4sos). El modelo copió mal una URL larga al llamar la herramienta: el veredicto 🟢 es de otra URL. Con links largos de rastreo pasa fácil.
Arreglo: que `verificar_url_virustotal` lea el link directo de `$('Prepare Payload').first().json.chatInput` cuando el argumento del modelo no sea idéntico a uno de los links del mensaje (o lo reemplace por ese). Riesgo: bajo-medio; probar con 10 links reales (sin exponer datos).

**H6. Patrón de campaña mal asignado. [V, 11999 y 12119; el regex probado en local]**
`PATRONES` en `Preparar Caso` usa `/suplantación de organismo|afip|anses|arca/i`. "arca" coincide con "mar**ca**ron" ("Lo marcaron como peligroso: 0"), que está en todos los informes de link. Todo 🟡/🔴 de link queda como `suplantacion_organismo` (11999: una tienda). Consecuencias: la tarjeta "Estafa detectada" dice "Se hace pasar por una empresa u organismo" para cualquier 🔴 de link sin regla específica, y el contador de campañas se infla. Al revés, 12119 (cuenta de WhatsApp robada) quedó `ninguno` porque el texto dice "cuenta de WhatsApp robada" y el regex pide "robo de cuenta de whatsapp".
Arreglo: `\b(afip|anses|arca)\b` y ampliar la regla de WhatsApp a `cuenta de whatsapp (robada|suplantada)|robo de cuenta`. Contar cuántos casos cambian con las ejecuciones de arriba (hoy 2 de 8 dan distinto). Riesgo: bajo.

**H7. Un caso fallido gasta uno de los 5 casos. [V por código, `Preparar Caso` y `Armar Datos Usuario`]**
`esCasoRealPC` devuelve verdadero para cualquier imagen, documento o video, sin mirar si hubo respuesta con semáforo. Si Gemini falla y se manda "No se pudo procesar la solicitud.", igual cuenta como caso. No hubo errores en las ejecuciones vistas, así que no pasó en la práctica.
Arreglo: contar solo si la respuesta tiene semáforo (🔴/🟡/🟢). Riesgo: bajo.

**H11. "Leelo para reconocerlo" con notas poco relacionadas. [V, 11893 y 12209]**
Mails de ARCA y "citación judicial" reciben notas de falsos llamados de ANSES. No es un error de veredicto, pero suma ruido. Arreglo: exigir que la nota coincida con el organismo o el tipo de mensaje. Riesgo: bajo.

**H12. 🟢 sobre links de rastreo sin analizar el destino. [V, 12007]**
Vera avisa "ese destino no lo analicé por separado" y aun así da 🟢. Arreglo: dar 🟡 hasta analizar el destino decodificado. Riesgo: medio (más 🟡 a links legítimos de mailings).

### C. Error silencioso

**H8. Los envíos "ok" no son entregas. [V, 12264 y 12265]**
`Enviar Promo Lote` marcó los 2 envíos como `aceptado PENDING`; casi al mismo tiempo llegó un `messages.update` con `status: FAILED` para uno de los números y `Filter Inbound` lo descartó. La alerta del lunes (12216) informa "7 de 7" con el mismo criterio. Sin plantillas pagas, fuera de las 24 h Meta acepta y no entrega. El propio nodo ya lo avisa en un comentario.
Arreglo: dejar pasar `messages.update` solo para registrar `FAILED/DELIVERED` en Redis por número y mostrar entregados reales en el informe. Riesgo: bajo.

**H9. Mails caídos y sin ningún aviso de errores. [V, 12216 y 12249]**
Todo nodo de mail (alerta, tarjeta, referido, premio, contacto, Observatorio, formulario de servicios) falla con timeout y deja la ejecución en `success`. El formulario de `/servicios` y los pedidos de contacto detectados por Vera no llegan a info@. Además no hay flujo de error configurado en el principal. Arreglo: Zoho por API HTTPS (pendiente de credencial OAuth, decisión de Germán) y un flujo de error que avise por WhatsApp a staff. Riesgo: medio.

**H13. Search Console caído desde hoy. [V, 12261]** Reconectar la credencial de Google. Solo afecta al analista.

**H14. Horarios en zona de Nueva York. [V]** Observatorio (documentado 10 y 20 h) corre a las 12 y 22 h AR; Search Console (06:30) corre a las 08:30 AR. Cosmético.

### D. Seguridad (cosmético para el cliente, grave para la empresa)

**H10. Claves en texto plano y visibles en el historial. [V]** Confirmado (f). "Config Secretos" guarda 11 claves en el nodo y las copia a la salida de `Interpretar Estado Suscripcion` y a otros nodos, por lo que cada ejecución las muestra (incluida la de Mercado Pago de producción y la de Evolution). Además Evolution manda el token de Meta en el campo `apikey` de cada webhook, de modo que queda en cada ejecución entrante y en los logs de Railway. La clave de Evolution parece armada con un número de teléfono (débil). Tres copias distintas: `Config Secretos`, `Config Secretos - Recordatorio` y `Config Envio Semanal`, y `Config MP` con su propio token de Mercado Pago (emitido el 23/10; el del principal es de agosto, así que [S] puede estar sin rotar o sin uso).
Arreglo: pasar las claves a credenciales de n8n o variables de entorno de Railway, rotar todas (Meta, Mercado Pago, Gemini, VirusTotal, Tavily, ElevenLabs, Evolution, secreto compartido) y activar la redacción de datos de ejecución. Riesgo: medio-alto; hay que tocar ~25 nodos y reprobar; rotar en horario tranquilo.

### Otros
- **Promo manual de hoy.** La ejecución 12264 salió de otro flujo (`ToB92V45s3WILLQg`, manual, no aparece en `search_workflows`). El texto dice "7 días gratis ... hasta el 16/12", que no coincide con la prueba por uso de V52. No puedo ver Redis: [S] si la persona de la prueba vieja responde, el flujo la bloquea igual (H3) y se rompe la promesa.
- **(d) Descartado.** `numDescargas` ya lee "500 mil" como 500.000 (probado en local con 12 casos). Queda un borde menor: "10 mill." se lee como 10 mil (subestima, no sobreestima).
- **Documentación desactualizada.** `CLAUDE.md` dice que V52 está publicada; la publicada es V53 (`8850a622`, hoy 09:46 AR; revertir a `b3a23fa7`).
- **Mensaje de recordatorio del día 7** ("Hoy termina tu semana de prueba gratis") sigue existiendo para la prueba vieja; para la prueba por uso no corre.

## 6. Qué queda por verificar
- Con un primer mensaje real de una persona nueva: bienvenida, ejemplo y 5 casos (V52 sigue sin verificarse con alguien real).
- Con un 🔴 real de link: texto de la tarjeta (H6).
- Audios, CBU, teléfono, mails, APK y perfiles: probar al menos 1 caso real de cada uno desde el celular de Germán.
- Agente web: probar una consulta real desde `/agente` (no se hizo para no gastar cupo ni escribir en Redis).
- Si la persona de la prueba vieja puede usar la promo de hoy.

## Para el tablero

**Bitácora**
| Fecha | Qué | Resultado |
|---|---|---|
| 09/12/2026 | Auditoría completa de Vera (solo lectura): 5 flujos, 14 días, 8 mensajes de personas, 4 herramientas con código revisado | `scripts/vera/control-total-2026-12-09.md`; 14 hallazgos; sin cambios en n8n |

**Oportunidades**
- Recuperar a la persona que pidió suscribirse el 03/12 (H2): mensaje personal de Germán dentro de la ventana de 24 h si escribe de nuevo. Etapa: Idea.
- Cobro: pasar de "captura leída por IA" a verificación contra Mercado Pago (H4). Etapa: Investigando.

**Necesita aprobación de Germán**
1. Migrar a las personas de la prueba vieja al régimen por uso con 5 casos (H3).
2. Rotar todas las claves y sacarlas de los nodos (H10). Pendiente desde el 21/10.
3. Credencial OAuth de Zoho para que vuelvan los mails (H9) y credencial de Google para Search Console (H13).
4. Corregir el regex de patrones y la copia de links (H5, H6) y el comportamiento de imagen en pendiente_pago (H1): quedan listos para que vera-n8n los aplique con la prueba de casos reales; ninguno se tocó.
5. Aclarar la promo "7 días gratis hasta el 16/12" enviada hoy (otro flujo, manual).


## Arreglos aplicados 09/12 (V54)
Aplicados por la sesión principal a pedido de Germán (09/12), con verificación byte a byte del borrador contra el código esperado antes de publicar. Publicado `beda134f-c860-44b2-953b-04f5251e9396`. **Para revertir: publicar `8850a622-2c40-4db5-aa55-981aec8a2db6` (V53).**
1. **`Preparar Caso`**: el patrón `suplantacion_organismo` pasó de `/suplantación de organismo|afip|anses|arca/i` a `/suplantación de organismo|\b(afip|anses|arca)\b/i`. Probado en local: coincide con arca, ARCA, ANSES, afip; no con "marcaron", "barca", "la marca". `Reportar al Observatorio` ya usaba `\b`.
2. **`Solicitar Comprobante`**: si es el primer contacto (`fechaPrimerContacto` vacío), el mensaje explica qué hace Vera y que antes de pagar hay 5 análisis de prueba, y se quitó el cierre redundante "Mientras tanto podés probarme". Para quien ya tenía contacto, el texto es el de siempre.
3. **Imagen de pago (nuevos nodos `¿Es otra imagen?` y `Volver al análisis`)**: si alguien en `pendiente_pago` (sin la prueba vencida) manda una imagen y Gemini responde `motivo = ilegible` por no ser un comprobante (no por falla técnica), la imagen vuelve al análisis normal, que ya cierra con el recordatorio del comprobante. Los demás motivos (monto, no_pago, falsa) y las fallas técnicas siguen con el mensaje de reintento de antes. **No se pudo probar de punta a punta** (ejecutarlo mandaría WhatsApp a personas reales): probar mandando una captura cualquiera desde un número en `pendiente_pago`.
4. **`verificar_url_virustotal`**: toma la URL tal como llegó en `chatInput` (si coincide por los primeros 20 caracteres con la del modelo); si no hay coincidencia o falla, usa la del modelo como antes. Probado en local con 7 casos (URL larga alterada, dos URLs, sin URL, puntuación final, www/http, sin `Prepare Payload`).
Sin cambios: cobros, estados, montos de Mercado Pago, claves y el pase de la prueba vieja a 5 casos (decisión de Germán pendiente).

## V54c (10/12): tareas aprobadas por Germán en el panel
- **5 análisis antes de pagar** (`2026-12-09-vera-5-gratis-en-pago`): `Solicitar Comprobante` muestra la bienvenida cuando `casosUsados` es 0 (o es primer contacto) y `Elegir Toque` usa un texto de toque de pago con "antes de pagar tenés 5 análisis de prueba" para quien no tiene `pi` ni `nc` > 0. Publicado `b8fffa71-d4e2-4e02-9ebc-d5f7968f2eca`; verificado byte a byte; revertir publicando `beda134f-c860-44b2-953b-04f5251e9396`.
- **Cortesía** (`2026-12-09-vera-cortesia`): el dato "34 personas" no era exacto. En Redis solo hay 4 registros `vera_u:*`; solo 2 tenían la prueba vieja con primer caso (`pi`). Los demás "cortado" no tienen `pi`, así que el flujo (V45) ya los reinicia en prueba. Se le dio un análisis de cortesía a la persona ...6897 (`nc=4`, estado prueba, marca `cz`); ...0266 ya tenía acceso gratis hasta el 16/12.

## V55b (12/12): Vera no contestaba
- Síntoma: 6 ejecuciones por webhook con error en ~0,2 s (11/12 13:14 UTC ×2, 12/12 20:21 UTC ×3, 20:24, 22:00 UTC). Las programadas por hora seguían bien.
- Causa: el nodo Redis `Marcar Media Reciente` (tipo de valor "automatic") recibía un número (`Date.now()`) y n8n devuelve "Could not identify the type to set". Cortaba el flujo antes de generar respuesta, para todo mensaje (también un simple "Hola").
- Arreglo: `keyType: string` y valor `String(Date.now())`. Publicado V55b `c5f92b11-1caf-48ee-8e0b-dfbbd43f5d35`. Revertir: publicar V55 `c4001b27-c4d1-4bda-af8f-7dd363857fb9`.
- Pendiente: verificar con un mensaje real después de la publicación; sumar un flujo de error que avise cuando un webhook falla (hoy nadie se entera).

## Aviso de errores (12/12)
- Flujo nuevo `OIySsCAKbAPTvYT8` "Vera: aviso de error" (publicado, activo). Está como flujo de error del flujo principal. Al fallar una ejecución: arma el aviso (flujo, nodo, error recortado, ejecución, hora AR), guarda `vera:ultimo_error` en Redis (7 días) y, si no hubo otro aviso en 15 min (`vera:aviso_error_reciente`), manda un WhatsApp solo a Germán por Evolution (host `evolution-api-production-bf51`, instancia `Agente Ciber`). Nunca escribe a usuarios.
- Probado con la ejecución manual: el registro en Redis y el control de repetición funcionan. **El envío por WhatsApp dio 401** con las dos credenciales Header Auth que existen en n8n: ninguna guarda la `apikey` de Evolution (la clave de Evolution vive en el nodo `Config Secretos`). Falta crear en n8n una credencial Header Auth con nombre `apikey` y la clave de Evolution; después se cambia la credencial del nodo `Avisar a Germán por WhatsApp`. Va junto con la rotación de claves.
- Límite: WhatsApp solo entrega texto libre si Germán le escribió a Vera en las últimas 24 h.
- Mientras tanto, el último error queda en Redis y el monitor de GitHub (cada 30 min) no detecta este tipo de falla (revisa sitio, n8n, Evolution, pero no que los mensajes se procesen).
