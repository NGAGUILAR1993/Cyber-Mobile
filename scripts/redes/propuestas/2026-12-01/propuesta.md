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

## Guion cronometrado (30 s, regla 1)
| Tiempo | Pantalla | Texto a leer (en pantalla) | Sonido |
|---|---|---|---|
| 0,0 – 3,0 | Negro. Caen 4 notificaciones de WhatsApp: "Andreani · Llamada de voz perdida" (10:12, 11:40, 13:05, 16:58); en lugar del avatar va el sticker rojo "LOGO COPIADO" (sin el logo real). Texto gigante desde el cuadro 0 | **ANDREANI LLAMÓ 4 VECES EN UN DÍA.** (3,0 s) | Un timbre de teléfono genérico sintetizado por notificación, sobre el compás |
| 3,0 – 6,0 | Entra el sello rojo con sombra amarilla, con un golpe | **NO ERA ANDREANI.** (3,0 s) | Bombo y corte |
| 6,0 – 6,6 | Barrido lento a negro (0,6 s) | — | Riser corto |
| 6,6 – 10,6 | Mano con el celular: chat con **Vera AI Antiestafas** (12:09). Sale el mensaje real enviado por Germán, con el número tapado (bloque negro). Título arriba | **ANTES DE DICTAR EL CÓDIGO, LE PREGUNTÉ A VERA.** + mensaje (4,0 s) | Entra el beat |
| 10,6 – 11,1 | "escribiendo…" | — | Filtro |
| 11,1 – 16,6 | **Respuesta REAL de Vera (01/12, 12:09)**, textual y resumida a lo legible: sello rojo "🔴 Es una estafa." + "No, bajo ningún concepto le pases ese código." + "Andreani y Mercado Libre nunca te van a pedir un código de verificación por WhatsApp para entregarte un paquete." Resaltador amarillo y círculo rojo a mano en "nunca te van a pedir un código" | 5,5 s | Golpe en el resaltado |
| 16,6 – 17,2 | El chat sube solo (0,6 s) | — | Whoosh |
| 17,2 – 21,2 | Llega lo que Vera manda después: "🛡️ Ayudá a frenar esta estafa: reenviale la tarjeta a tu familia o a tus grupos" + la **tarjeta real "ESTAFA DETECTADA · Te piden el código para robarte el WhatsApp"**. Zoom lento a la tarjeta. Título: **"Y TE DA EL AVISO PARA TU FAMILIA."** | 4,0 s | Groove |
| 21,2 – 21,8 | El fondo se llena de rojo (0,6 s) | — | Riser |
| 21,8 – 24,3 | Semáforo en franjas con el **rojo** encendido (el que dio Vera). Sello a pantalla completa **"ES ESTAFA."** | 2,5 s | Drop |
| 24,3 – 24,9 | Barrido amarillo (0,6 s) | — | — |
| 24,9 – 30,0 | **Entrega:** "3 SEÑALES DE QUE NO ES EL CORREO". Las 3 señales entran a 24,9 / 25,5 / 26,1 y quedan fijas. Franja negra: **"NINGÚN REPARTIDOR NECESITA TU CÓDIGO."** + `cybermobile.com.ar/vera · 7 días gratis` | Placa completa 5,1 s (la última señal queda 3,9 s) | Último golpe y corte seco en 30,0 |

Ningún texto queda menos de 2,5 s, los mensajes de chat duran 4,0 s o más y las transiciones son de 0,6 s. La escena aparte del código de WhatsApp (la notificación "No compartas este código") se sacó para hacerle lugar a la tarjeta real de Vera, porque Vera ya explica el código en su respuesta. Si al animar algo no entra, se saca el zoom a la tarjeta (17,2 a 21,2) antes que acelerar.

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
**Afro house a 120 BPM, en La menor**, sintetizada con un `musica_afro.py` nuevo, sin derechos. El motivo es un timbre de teléfono genérico de dos tonos, hecho a mano y sin samplear el de WhatsApp, que marca las 4 llamadas del gancho. El drop cae en el sello. No repite ninguna anterior: pop-electrónico 106, techno 126, thriller 90, garage 132, lo-fi house 118, synthwave 100 y DnB 172 (propuesto).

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
