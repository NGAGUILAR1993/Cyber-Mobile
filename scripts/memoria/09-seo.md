<!-- Movido tal cual desde CLAUDE.md (líneas 191-209) el 02/12/2026. SEO. -->

## SEO (plan basado en el reporte de Bunzy)
- **Guías en `/guias`:**
  - Fuente: `guias/guias.json`. Generador: `scripts/guias/generar.mjs`.
  - Salida estática: `guias/<slug>/index.html`, `guias/lista.json` y el bloque de la portada entre las marcas `guias:inicio` y `guias:fin`.
  - El sitemap (`api/sitemap.js`) las incluye solas.
- **Publicadas:** verificar-estafa-whatsapp, que-es-phishing, verificar-numero-desconocido (13/10); de-quien-es-un-cbu (17/10); como-saber-si-es-estafa (18/10, incluye la sección "Las estafas por WhatsApp más comunes en Argentina"); que-hacer-si-fui-victima-de-phishing (20/10); inversiones-falsas-como-reconocerlas (27/10); tienda-falsa-compras-online (28/10, ataca "fraude en compras online" y "tienda falsa", con sección del CyberMonday 2026); estafas-por-whatsapp-mas-comunes (29/10, 14 modalidades con mensaje típico, cómo reconocerla y qué hacer; enlaza a como-saber-si-es-estafa y a las demás guías). Desde el 20/10 el generador acepta links `[texto](/ruta)` o a dominios oficiales de una lista cerrada (gob.ar, gov.ar, mercadopago.com.ar, whatsapp.com, ftc.gov) y pone la caja de Vera arriba, después de la respuesta.
- **Títulos y descripciones (18/10):** se reescribieron para subir el CTR (título ≤60, descripción ≤155, palabra buscada adelante, "gratis"/2026/Argentina cuando aplica) en las guías, `/guias`, la portada y `/observatorio`. Mantener esos largos en las guías nuevas.
- **Automático:** tarea programada "SEO: libre" (lunes a viernes 10:10 AR, ligada a la sesión original). Martes y jueves publica la próxima de "Faltan" y manda un mail con el link para pedir la indexación en Search Console; los otros días hace mejoras de SEO.
- **Search Console 20/10 (28 días: 179 impresiones, 6 clics, puesto 15,4):** la guía del CBU ya aparece ("a quién pertenece" puesto 1; "con el CBU puedo saber de quién es la cuenta" puesto 8) y "phishing" puesto 3. Aparecemos lejos en "qué hacer si fui víctima de phishing" (79), "fraude en compras online" (39) y "sobre inversiones" (6). La marca "cyber mobile" sale 4.ª: falta reforzarla (datos estructurados de organización con Instagram y TikTok).
- **Faltan** (2 o 3 por semana; primero las que Search Console ya muestra, después por búsquedas):
  - denunciar estafa por WhatsApp (480);
  - cómo saber si un email es falso (320);
  - cómo saber si un link es seguro (140);
  - cómo saber si una cuenta bancaria es confiable (140);
- **Competencia:** mediavox.co (puesto 18) y detect.ar (puesto 14) para "verificar estafa whatsapp argentina".
- **Hecho (21/10):** en de-quien-es-un-cbu se sumó la pregunta frecuente literal "¿Con el CBU puedo saber de quién es la cuenta?" (primera del FAQ). En la portada, `Organization` ya tenía `logo` y `contactPoint` con el WhatsApp de Vera; **falta sumar TikTok a `sameAs`**: el usuario no está confirmado (`scripts/redes/TIKTOK.md` dice `@cybermobile.ar` o, si estaba tomado, `@vera.antiestafas`). Cuando Germán confirme el usuario, agregar `https://www.tiktok.com/@<usuario>`.
- **Base de comparación:** SEO 71, visibilidad en IA 55, velocidad en celular 73. Volver a correr el análisis gratis de Bunzy unas 3 semanas después del 13/10.
- **Search Console:** es una propiedad de dominio, así que el sitemap se envía con la URL completa `https://www.cybermobile.com.ar/sitemap.xml`. Hay una entrada vieja mal cargada (`sitemap.xml](...`) que conviene borrar.
