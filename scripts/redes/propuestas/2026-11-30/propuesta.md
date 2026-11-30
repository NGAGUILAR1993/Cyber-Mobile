# Propuesta lunes 30/11 · "92 antivirus no vieron nada" (El tablero de Vera · ep. 2)

**Estado:** PROPUESTA para aprobar. Solo preview (regla 12). No se anima ni se publica nada sin el OK de Germán.
**Preview:** `scripts/redes/propuestas/2026-11-30/preview.jpg` (3 cuadros clave, 1080x1920 c/u). Fuente: `p.html` + `shot.mjs`.

## Concepto
Una tienda trucha de Topper (`ar.topperoutlet.shop`) sigue activa hoy y pasa limpia por 92 de 93 antivirus. El reel rompe la creencia de que "si el antivirus no dice nada, es segura": se la mandamos a Vera, la marca en amarillo con señales que cualquiera puede ver, y cerramos con la oficial, `topper.com.ar`.

**Por qué es distinta:** es un caso real con nombre y apellido (el dominio se puede mostrar), con un dato que sorprende (92 de 93) y con la claridad de fraude.uy ("no es de [marca]") en nuestro estilo. No repite nada de los últimos 45 días. Al reel "Este reloj miente" (24/11, no producido) no se le parece: ese era el truco del reloj, con sello rojo. Acá el tema es cómo decide Vera y el veredicto es **amarillo**, honesto con lo que Vera respondió de verdad.

## Gancho
- En pantalla (0 s): **"92 ANTIVIRUS NO VIERON NADA."** sobre una grilla de 93 casilleros verdes, uno rojo con círculo a mano.
- Giro (4 s): sello rojo **"IGUAL, NO ES DE TOPPER."**
- `hookscore.py`: **62,6 (OK)** con "92 antivirus no vieron nada. Igual no es de Topper." (variantes: 59,8 · 58,5 · 49,2).

## Guion cronometrado (30 s, regla 1)
| Tiempo | Pantalla | Texto a leer (tiempo en pantalla) | Sonido |
|---|---|---|---|
| 0,0 – 1,2 | Negro. Arriba `🔒 ar.topperoutlet.shop` con subrayado ondulado rojo. Los 93 casilleros se encienden en verde, uno por golpe de hi-hat; el n.º 41 sale rojo | Dominio a la vista desde 0,0 | Blips del escaneo como hi-hats |
| 0,3 – 4,0 | **"92 ANTIVIRUS NO VIERON NADA."** (NADA en verde). Contador: "93 ANTIVIRUS · 92 SIN ALERTA · 1 LA MARCA" | 3,7 s | Entra el beat |
| 1,2 – 1,8 | Círculo rojo a mano se dibuja alrededor del único ✕ (0,6 s) | — | — |
| 4,0 – 7,0 | Sello rojo con sombra amarilla, entra con golpe: **"IGUAL, NO ES DE TOPPER."** | 3,0 s | Golpe de bombo + corte del bajo |
| 7,0 – 7,6 | Transición lenta: barrido crema (0,6 s) | — | — |
| 7,6 – 11,6 | Crema. Mano con el celular: la **tienda real** (captura del 30/11). Marcas a mano: círculo en "$ 21.77" + sticker "¿DÓLARES?", subrayado en "Black Friday sale". Arriba: **"ESTÁ ACTIVA. HOY."** | 4,0 s | Sigue el groove |
| 11,6 – 12,2 | Desliza al chat de WhatsApp con **Vera AI Antiestafas** | — | Whoosh |
| 12,2 – 16,2 | Sale el mensaje: captura + `ar.topperoutlet.shop` + "¿Es de Topper? Está todo en oferta". Título: **"¿ES DE TOPPER? SE LO MANDÉ A VERA."** | 4,0 s | — |
| 16,2 – 16,8 | "escribiendo…" | — | Tensión (filtro) |
| 16,8 – 22,3 | Respuesta **real** de Vera (🟡). Resaltador amarillo en cada señal, una por compás | 5,5 s | Golpe por resaltado |
| 22,3 – 22,9 | Transición: el fondo se llena de amarillo (0,6 s) | — | Riser |
| 22,9 – 26,4 | Amarillo pleno. Semáforo en franja: se enciende el amarillo. Sello **"NO ES TOPPER."** + "AMARILLO = NO COMPRES HASTA VERIFICAR". Debajo: "Este: ~~ar.topperoutlet.shop~~ · La oficial: **topper.com.ar**" | 3,5 s | Drop |
| 26,4 – 30,0 | Franja negra: **"UN ANTIVIRUS MIRA EL LINK. VERA MIRA LAS SEÑALES."** + `cybermobile.com.ar/vera · 7 días gratis` | 3,6 s | Último golpe y corte seco en 30,0 |

Cronometrado: ningún texto queda menos de 3,0 s; el mensaje dura 4,0 s y la respuesta de Vera 5,5 s; transiciones de 0,6 s. Si al animar algo no entra, se saca la escena de la tienda (7,6 a 11,6) y la captura queda solo dentro del chat, antes que acelerar.

## Datos y transparencia (lo que hay que cumplir al producir)
- **Respuesta de Vera:** en el mock está **recreada** (rótulo en el cuadro 2). Antes de producir hay que mandarle el link a Vera desde el número del staff y usar la **captura real** (con el semáforo que dé ese día). Si da otro color o señales distintas, se ajustan los textos del cuadro 3. No se publica una respuesta de Vera inventada.
- **1 de 93:** dato del análisis de Vera con VirusTotal (24/11; el motor que la marca es alphaMountain.ai). Se vuelve a verificar el día de producción y se usa el número de ese día.
- **Tienda activa:** confirmada con Firecrawl el 30/11 (HTTP 200, sigue con "Black Friday sale", precios en USD 21,77 a 59,95, "All Eu Tax & Duties Will Be Paid For By our Shop", productos con "Dropshipping" / "OEM" / "Wholesale" en el nombre). Fuente pública de la denuncia: post de un servicio técnico de Santa Fe en Instagram (05/11). Oficial: `topper.com.ar`.
- **Marca:** "Topper" aparece solo como texto (es el nombre que usa el dominio falso), **sin logo ni fotos de la marca**. La captura es de la tienda trucha, que no usa el logo de Topper. Sin datos personales.
- **Para decidir Germán:** nombrar a Topper es lo que le da fuerza al gancho (lo que le gustó de fraude.uy), pero es una marca real. Alternativa si prefiere no nombrarla: "NO ES DE LA MARCA QUE DICE SER" y el dominio a la vista (pierde fuerza).

## Música (nueva, no repite)
**Drum and bass liquid, 172 BPM (medio tiempo en 86 en el arranque), Mi menor**, sintetizada con un `musica_dnb.py` nuevo (sin derechos). Los 93 casilleros entran como **blips de escáner** que hacen de hi-hat; el break completo entra en el sello (4,0 s) y el drop en el amarillo (22,9 s). No repite: pop-electrónico 106, techno 126, thriller 90, garage 132 (propuesto), lo-fi house 118, synthwave 100.

## Cierre / CTA
Sin "Comentá VERA" en el video: cierra con una idea ("Un antivirus mira el link. Vera mira las señales.") y la marca. En el texto, la prueba con link en la bio.

## Texto de Instagram
```
92 de 93 antivirus revisaron esta tienda y no vieron nada. Igual, no es de Topper.

ar.topperoutlet.shop sigue activa hoy. Usa el nombre de la marca en el link, pero la tienda oficial es topper.com.ar.

Lo que el antivirus no ve, lo ves vos si sabés dónde mirar:
🚩 Una tienda ".ar" que cobra en dólares y está en inglés.
🚩 Te promete pagar "los impuestos de la Unión Europea". Sos de Argentina.
🚩 Zapatillas con "Dropshipping" y "Wholesale" en el nombre: mercadería de mayorista, no de la marca.
🚩 Sin CUIT, sin dirección, sin teléfono.

Vera la marcó en amarillo: no compres hasta verificar. Que un link no tenga alertas no lo vuelve seguro. Vera lo cruza con otras fuentes y señales antes de darte el semáforo.

Según nuestro Observatorio de Fraude Digital, la tienda online falsa es la N.º 1 del ranking internacional de noviembre.

¿Te pasaron una oferta así? Mandale el link a Vera antes de pagar. Link en la bio, 7 días gratis.

Guardalo para Navidad: vuelven con otra marca.

#estafas #comprasonline #argentina
```
Línea opcional, solo si sale hoy 30/11: "Último día: si compartís a Vera con alguien, te llevás 3 meses gratis."

## Texto de TikTok
```
92 antivirus dijeron que estaba todo bien. No es de Topper 👟 La oficial es topper.com.ar. Mirá qué la delata. Link en el perfil · 7 días gratis
#estafas #comprasonline #argentina
```

## Por qué suma
- **Seguidores:** caso real, de hoy y con una marca que todos conocen. El dato 92/93 rompe una creencia y se comenta ("¿y entonces para qué el antivirus?"). Abre el episodio 2 de "El tablero de Vera", una serie que la gente puede esperar.
- **Pruebas de Vera:** muestra a Vera decidiendo con señales y no solo con un número. Es la razón para usar una especialista y no un antivirus. El texto pide el link antes de pagar, justo cuando se viene la compra de Navidad.
- **Embudo:** confianza (cómo trabaja Vera por dentro) con empujón a la prueba. Se mide con alcance a no seguidores, guardados y clics en `/vera?o=bio` en las 48 h siguientes.

## Historia de apoyo
Encuesta antes del reel: captura real de la tienda + "¿Comprarías acá?" Sí / No. Al día siguiente: "El 92 de 93 tenía trampa: mirá el reel".
