# Propuesta martes 01/12 · "No era Andreani"

**Estado:** PROPUESTA para aprobar, con la respuesta real de Vera ya incluida (01/12). Solo preview (regla 12): `scripts/redes/propuestas/2026-12-01/preview.jpg` (3 cuadros, 1080x1920 c/u; fuente `p.html` + `shot.mjs`). No se anima ni se publica nada sin el OK de Germán.

## Por qué esta y no Topper (30/11)
Los datos de los últimos 30 días dicen que lo único que rindió fue GTA 6: noticia real, de esa semana, con una marca que todos conocen y una captura real de Vera. Topper ya no cumple la primera condición: el Black Friday terminó y sigue esperando la captura de Germán. **Andreani** sí cumple las tres:
- **Es de esta semana.** Salió el 30/11 en La Opinión (San Pedro) y en medios de Ramallo y Casilda. En la oficina de Andreani le dijeron al vecino que "muchas personas" fueron por lo mismo.
- **Todos la reconocen, y justo ahora.** Después del Black Friday medio país espera un paquete de Mercado Libre.
- **Daño grave.** Es secuestro de cuenta de WhatsApp (n.º 7 del Observatorio en Argentina, riesgo alto) y nunca la usamos en los últimos 45 días.
- Además cumple lo que guardamos en IDEAS.md: "Lo que llega después del Black Friday" (guardada para el 1/12) y "6 dígitos" (guardada el 09/11).
Topper queda en cola para la semana de Navidad ("vuelven con otra marca"), cuando llegue la captura.

## Concepto
Un estafador llama 4 veces en un día haciéndose pasar por Andreani. Te dice que para entregarte el pedido le tenés que dictar "el código que te llegó". Ese código no tiene nada que ver con el paquete: es el que abre tu WhatsApp en otro celular. El reel arranca con las 4 llamadas perdidas y el giro "NO ERA ANDREANI". Después le preguntamos a Vera antes de dictar el código (con su respuesta real) y cerramos con una placa de 3 señales hecha para mandársela a quien espera un pedido.

## Gancho del segundo 0
- En pantalla desde el cuadro 0: **"ANDREANI LLAMÓ 4 VECES EN UN DÍA."** sobre 4 notificaciones de "Llamada de voz perdida" que caen una por golpe. No hay logo ni presentación.
- Giro a los 3,0 s: sello rojo **"NO ERA ANDREANI."**
- `hookscore.py`: **62,6 (OK)**. Variantes: "Andreani te llamó 4 veces hoy. No era Andreani: quieren tu..." 61,2 · "Tu pedido de Mercado Libre está en camino..." 52,6 · "4 llamadas de Andreani en un día. Ninguna era de Andreani." 50,6 · "Si Andreani te pide este código, perdés tu WhatsApp." 39,2.

## Guion PRODUCIDO y cronometrado (aprobado por Germán el 01/12: "si animalo siempre mostremos el chat real con vera")
Reel final: `redes/2026-12-01/no-era-andreani/reel.mp4` (30,0 s, 1080x1920, 30 fps). Música: afro house a 120 BPM (1 tiempo = 0,5 s), así que los golpes caen en tiempos enteros. Tiempos medidos sobre el render cuadro por cuadro (`fuente/reel.html`, función `render(t)`).

| Tiempo | Pantalla | Texto a leer | En pantalla | Sonido |
|---|---|---|---|---|
| 0,0 – 3,0 | Negro. Caen 4 notificaciones recreadas "Andreani · Llamada de voz perdida", una por tiempo (0,0 / 0,5 / 1,0 / 1,5), con el sticker "LOGO COPIADO". Subrayado ondulado (1,5 – 2,1) | **ANDREANI LLAMÓ 4 VECES EN UN DÍA.** (desde el cuadro 0) | 6,0 s (sigue con el sello) | Timbre genérico de 2 tonos en cada notificación |
| 3,0 – 6,0 | Golpe del sello rojo | **NO ERA ANDREANI.** | 3,0 s | Boom en 3,0 + groove completo |
| 6,0 – 6,6 | Barrido crema de abajo hacia arriba con la mano y el celular | — | 0,6 s | Riser |
| 6,6 – 10,6 | **CAPTURA REAL** (recortes de `vera-respuesta-real-tapada.png`, ×3,2): el mensaje de Germán, número tapado con un bloque negro. Sticker "NÚMERO TAPADO" (7,0 – 10,6). Zoom lento | **ANTES DE DICTAR EL CÓDIGO, LE PREGUNTÉ A VERA.** + mensaje | 4,0 s | Groove |
| 10,6 – 11,2 | Paneo del chat hasta la respuesta, cambia el título | — | 0,6 s | — |
| 11,2 – 16,7 | **RESPUESTA REAL DE VERA** (recortes de la captura): "🔴 Es una estafa. No, bajo ningún concepto le pases ese código. / Andreani y Mercado Libre nunca te van a pedir un código de verificación por WhatsApp para entregarte un paquete." Subrayado amarillo (12,0 – 12,5) y círculo rojo (12,5 – 13,1) en "nunca te van a pedir un código" | **LA RESPUESTA REAL DE VERA.** | 5,5 s (6,1 s contando la entrada) | Break: pad suave y bombo a medio tiempo |
| 16,7 – 17,3 | Paneo hasta la tarjeta | — | 0,6 s | — |
| 17,3 – 21,3 | **TARJETA REAL "ESTAFA DETECTADA"** y su texto ("ALERTA DE LA RED CYBER MOBILE… es una ESTAFA… No respondas, no toques links y no transfieras"). Paneo lento de 18,4 a 20,9 para leer el texto | **Y TE MANDA EL AVISO PARA TU FAMILIA.** | 4,0 s | Groove |
| 21,3 – 21,9 | Círculo rojo que se abre desde el centro | — | 0,6 s | Riser |
| 21,9 – 24,4 | Recorte real "🔴 Es una estafa." con el rótulo "VERA, TEXTUAL:" y sello **"ES ESTAFA."** (golpe en 21,9) | ES ESTAFA. · NO ERA ANDREANI. NO ERA EL CORREO. | 2,5 s (sigue a la vista durante el barrido, hasta 25,0) | Boom |
| 24,4 – 25,0 | Barrido amarillo de derecha a izquierda | — | 0,6 s | — |
| 25,0 – 30,0 | Placa **"3 SEÑALES DE QUE NO ES EL CORREO."** Señales en 25,0 / 25,5 / 26,0; franja negra "NINGÚN REPARTIDOR NECESITA TU CÓDIGO." + `cybermobile.com.ar/vera · 7 días gratis` en 26,5 | Placa completa | Título 5,0 s · señal 3: 4,0 s · franja: 3,5 s | Golpe de conga en cada entrada; boom en 29,5; corte en 30,0 |

Control: las capturas y los mensajes quedan 4,0 s o más, cada placa 2,5 s o más y las transiciones duran 0,6 s. Ningún elemento se aceleró. La escena aparte del código de WhatsApp se sacó para que entre la tarjeta real.

**Regla nueva (Germán, 01/12):** todo lo que se ve de Vera sale de la captura real (`vera-respuesta-real-tapada.png`): la respuesta, el semáforo 🔴, la tarjeta y el encabezado "Cyber Mobile" (este último, del original, sin datos personales). Solo se recortó por líneas para que entre en el celular vertical, se amplió con zoom y se sumaron encima las marcas a mano. No se reescribió ni se redibujó nada de Vera. El número del estafador aparece únicamente como un bloque negro pintado.
**Zona segura:** todo lo que hay que leer queda entre y=140 y y=1480, y entre x=60 y x=950. Por eso el mismo archivo sirve para IG y TikTok y no hizo falta un `reel-tiktok.mp4`.


## La entrega (cuadro 3, para guardar y mandar)
1. **TE LLAMAN POR WHATSAPP.** El aviso real llega por mail, con tu número de seguimiento.
2. **TE PIDEN UN CÓDIGO.** Ese código no entrega nada: abre tu WhatsApp en otro celular.
3. **DESPUÉS, EL DE TU MAIL.** Así no podés recuperar la cuenta.
Cierre: "NINGÚN REPARTIDOR NECESITA TU CÓDIGO." La placa también sale sola como historia y como imagen para el canal de WhatsApp (repurposing).

## Datos y transparencia
- **Todo sale de la nota** (La Opinión, 30/11): las 4 llamadas en un día, que lo llaman por WhatsApp para coordinar la entrega de una compra de Mercado Libre, que le piden el código de WhatsApp y después el del mail, y que en la oficina de Andreani le dijeron que ellos no piden ningún código por WhatsApp y que el seguimiento se manda por mail. Los medios de Ramallo y Casilda describen el mismo método, con foto y logo falsos de Andreani.
- **Pantallas recreadas:** las notificaciones y el código llevan el rótulo "PANTALLA RECREADA". El código va tapado (███-███).
- **Respuesta de Vera: RECIBIDA (01/12, 12:09).** Germán la pasó desde su WhatsApp: 🔴 "Es una estafa." El cuadro 2 usa ese texto textual, recortado a las 2 frases clave y rotulado "RESPUESTA REAL DE VERA · 01/12 · TEXTO TEXTUAL, RESUMIDO". La captura original queda fuera del repo. En la carpeta están `vera-respuesta-real-tapada.png` (la captura recortada, con el número pintado en negro sólido en sus 2 apariciones) y `vera-tarjeta-real.png` (la tarjeta "ESTAFA DETECTADA" que mandó Vera). Vera también dijo que el número no tiene denuncias públicas, pero que los estafadores cambian de número seguido. Esa parte no entra legible en la pieza y no se usa; tampoco se dice nunca que "el número está denunciado".
- **Marcas:** Andreani y Mercado Libre aparecen solo como texto, sin logos. El número del estafador va siempre tapado (regla 3).

## Para Germán (regla 15): hecho el 01/12, respuesta real recibida (queda como registro)
Desde su WhatsApp, mandarle a Vera este mensaje (con el número que difundieron los medios de Ramallo como el que usan para estas llamadas):
> Me llamó 4 veces "Andreani" por WhatsApp desde el +54 11 XXXX-XXXX (número del estafador: va en el chat a Germán, no en el repo). Para entregarme el pedido de Mercado Libre me piden el código que me llegó. ¿Se lo paso?

Si puede, que sume la foto de la nota (el perfil falso de Andreani en WhatsApp): https://www.laopinionsemanario.com.ar/noticia/alertan-por-una-estafa-virtual-se-hacen-pasar-por-andreani-para-robar-cuentas-de-whatsapp (la imagen no se pudo bajar desde acá porque el proxy bloquea el CDN del diario). Después devuelve la captura de la respuesta.

## Música (nueva, no repite)
**Afro house a 120 BPM, en La menor**, sintetizada con `redes/2026-12-01/no-era-andreani/fuente/musica_afro.py` (numpy), sin derechos. **USADA en el reel final del 01/12: la próxima pieza tiene que cambiar de estilo.** El motivo es un timbre de teléfono genérico de dos tonos, hecho a mano y sin samplear el de WhatsApp, que marca las 4 llamadas del gancho. El drop cae en el sello. No repite ninguna anterior: pop-electrónico 106, techno 126, thriller 90, garage 132, lo-fi house 118, synthwave 100 y DnB 172 (propuesto).

## Texto de Instagram
```
"Andreani" lo llamó 4 veces en un día. No era Andreani.

Pasó en San Pedro y ya se repite en otras ciudades: te llaman por WhatsApp, te dicen que es por tu pedido de Mercado Libre y te piden "el código que te llegó" para entregártelo.

Ese código no entrega ningún paquete. Abre tu WhatsApp en otro celular.

3 señales de que no es el correo:
1. Te llaman por WhatsApp. El aviso real llega por mail, con tu número de seguimiento.
2. Te piden un código. Ninguna entrega lo necesita.
3. Después te piden el de tu mail, para que no puedas recuperar la cuenta.

Si ya lo dictaste: volvé a registrar WhatsApp con tu número y activá la verificación en dos pasos.

Antes de dictar nada, se lo pregunté a Vera. Mirá qué me contestó.

Mandáselo a quien esté esperando un pedido.

¿Te llegó algo raro? Mandáselo a Vera antes de contestar. Link en la bio, 7 días gratis.

#estafas #andreani #argentina
```

## Texto de TikTok (con palabras que se buscan)
```
Andreani estafa por WhatsApp: te llaman por tu pedido de Mercado Libre y te piden un código. Es estafa: ese código es tu cuenta de WhatsApp. No hay link falso, te lo piden por llamada. Pasa en Argentina esta semana. 3 señales al final. Link en el perfil · 7 días gratis
#andreani #estafa #mercadolibre #whatsapp #argentina
```

## Por qué va a rendir más (según los datos de los últimos 30 días)
- **Copia lo que funcionó con GTA 6:** noticia real de la semana, marca conocida y captura real de Vera. GTA 6 multiplicó por 4 a 10 el resto en IG (131 vistas) y fue el mejor en TikTok (347).
- **Gancho en el cuadro 0:** pega en el salto del 33 al 87 % en los primeros 3 s, porque abre directo con la estafa en letra gigante, sin logo. Los reels con buen tiempo de visión y poco alcance (17/11 y 25/11) tenían buena retención y fallaban en el gancho.
- **Placa de 3 señales:** ataca el 0 de compartidos y 0 de guardados con una placa pensada para mandar ("a quien espera un pedido") y para guardar. Además se repite como historia y en el canal.
- **Caption de TikTok:** hasta ahora estaba vacío o tenía solo la URL. Este lleva "Andreani", "estafa", "Mercado Libre", "WhatsApp", "código" y "Argentina", que es lo que la gente busca esta semana.
- **Embudo:** alcance y confianza (Vera responde de verdad antes de que dictes el código). Se mide con las vistas a no seguidores, los compartidos y guardados (meta: más de 0) y los clics de `/vera?o=ig` y `/vera?o=tiktok` en las 48 h siguientes.
