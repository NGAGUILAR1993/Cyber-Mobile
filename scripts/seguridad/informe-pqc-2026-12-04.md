# Informe: preparación para criptografía poscuántica (PQC) · 04/12/2026

Para: Germán. De: Equipo de agentes de Cyber Mobile. Solo lectura de código e investigación web: no se tocó producción, n8n, Vercel ni el código del sitio. No hay claves ni secretos en este informe (solo nombres de variables y algoritmos).

## Resumen ejecutivo (8 líneas)
1. **Lo del "cartel rojo en 100 días" es real pero está mal contado.** Google (Chrome) anunció el 03/12/2026 que desde el **15/03/2027** (101 días desde hoy) mostrará una pantalla completa de advertencia en sitios cuyo certificado pase por una autoridad de certificación (CA) con clave **ECDSA P-256**. No es "sitios sin certificados poscuánticos": esos todavía casi no existen.
2. **Al sitio principal no le afecta (verificado hoy desde afuera):** el escaneo público de SSL Labs (04/12) muestra la cadena de cybermobile.com.ar sin ninguna CA P-256 (certificado RSA 2048 de Let's Encrypt, vence el 27/01/2027, se renueva solo). Falta lo mismo para los dominios de n8n y Evolution en Railway. Plazo sugerido: 18/12.
3. **Lo urgente de verdad es el intercambio de claves híbrido (X25519MLKEM768)**, contra "guardar hoy, descifrar mañana". **Vercel ya lo ofrece** (documentación oficial) y **el escaneo externo de hoy lo confirma en cybermobile.com.ar**: el servidor ofrece X25519MLKEM768 en sus dos IP (TLS 1.2 y 1.3, nota A+ y A). Los visitantes con Chrome 131+, Firefox 132+ o Safari 26+ lo negocian solos. Queda pendiente tu comprobación manual de 1 minuto.
4. **Railway (n8n, Evolution), Meta (WhatsApp) y Mercado Pago: no verificado.** No encontramos documentación oficial que diga que soportan intercambio poscuántico. Hay que preguntarles (plantilla en el plan).
5. **Nuestro código casi no usa criptografía asimétrica propia.** Usamos HMAC-SHA-256, comparaciones en tiempo constante y números aleatorios del sistema: eso aguanta a una computadora cuántica. Lo vulnerable (RSA/ECC) vive en TLS, es decir, en los proveedores.
6. **Hallazgo más importante del inventario, no cuántico:** `api/login.js` devuelve la propia contraseña de administración como "token" de sesión. Conviene cambiarlo (necesita tu aprobación).
7. **Más urgente que todo lo poscuántico: rotar las claves de n8n expuestas** (fila 2026-12-04-claves-n8n-expuestas del panel; no pudimos leer esa fila desde acá).
8. **Para clientes B2B:** se puede responder con honestidad "inventario hecho, simétrico y hash en 256 bits, TLS híbrido en el sitio vía Vercel, proveedores consultados, plan de agilidad criptográfica". No prometer "somos poscuánticos".

---

## 1. Qué es hecho, qué es inferencia y qué es supuesto

### Hechos (con fuente leída hoy, 04/12/2026)
- Google, "Keeping HTTPS Connections Safe in Chrome", 03/12/2026: desde el 15/03/2027 Chrome deja de confiar en CA con clave ECDSA P-256 y muestra una pantalla completa a los sitios cuya cadena pase por una. Pide un certificado de una CA sin P-256 (idealmente compatible con CNSA 1.0) y "alienta fuertemente" migrar las claves del servidor fuera de P-256 y adoptar X25519MLKEM768. Los certificados poscuánticos reales (Merkle Tree Certificates, MTC) llegan "muy temprano el año próximo". https://blog.google/security/keeping-https-connections-safe-in-chrome/
- El tuit del 04/12/2026 (21:05 UTC) es de Guillermo Rauch, CEO de Vercel: "In 100 days, websites without post-quantum certificates will show a red screen on Google Chrome". Dice que Vercel acelera el despliegue de P-384 en su CDN, que el 50% de las emisiones nuevas ya son P-384 y que el plan Hobby ya está habilitado. https://x.com/rauchg/status/2128958956806803699 . **Cruce:** su "100 días" coincide con el 15/03/2027, pero la fuente primaria (Google) habla de CA con P-256, no de falta de certificados poscuánticos. El tuit simplifica de más.
- La hoja de ruta de Chromium (27/02/2026) que nos pasaste puso el bloqueo de sitios sin PQ en la Etapa 4 "far-future". El anuncio del 03/12 es otra medida (P-256) y no la reemplaza; no la releímos hoy (dato del pedido).
- Vercel (docs, "Encryption and TLS", actualizada 15/09/2026): TLS 1.2 y 1.3, ofrece X25519MLKEM768 en los handshakes; se negocia solo en Chrome 131+, Firefox 132+, Safari 26+; también ECH. Sin costo. https://vercel.com/docs/cdn-security/encryption y https://vercel.com/changelog/post-quantum-crypto
- Let's Encrypt (03/12/2026): sus raíces e intermedias ECDSA usan 384 bits; las intermedias RSA, 2048; apunta a certificados MTC (ML-DSA) generalmente disponibles "a principios de febrero de 2027" (sin fecha firme); recomienda pedir certificados ECDSA de 384 bits. https://letsencrypt.org/2026/12/03/crypto-algorithms.html
- Railway (docs "Working with Domains", leídas hoy): emite certificados Let's Encrypt con claves ECDSA, de 90 días, renovación automática. No hay mención de poscuántico. https://docs.railway.com/networking/domains/working-with-domains
- Cloudflare (blog 03/12/2026): el cifrado poscuántico entre visitante y Cloudflare está activado por defecto desde 2022, sin costo adicional (también en el plan gratis, según su página de PQC y la nota que la reproduce); 73% del tráfico humano ya lo usa; se declara "totalmente poscuántico" en 2027 (antes 2029); piensa emitir sus primeros MTC a principios de 2027, gratis. Su documentación técnica (modificada 03/07/2026) todavía dice 2029: está desactualizada respecto del blog. https://blog.cloudflare.com/project-quantum-leap , https://developers.cloudflare.com/ssl/post-quantum-cryptography/ , https://www.cloudflare.com/pqc/
- Declaración conjunta ONCD, NSA y CISA (02/12/2026): las novedades "no presentan una amenaza inmediata y generalizada", pero piden actualizar la infraestructura "con rapidez". Guía de la NSA "Immediate Actions to Push Toward Post-Quantum" (01/12/2026): 1) inventariar la criptografía, 2) pasar TLS a 1.3 con perfiles aprobados, 3) CA y raíces, 4) certificados y firmas, 5) actualizar software, 6) aislar lo que no se puede actualizar. https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/ y https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF
- Cloudflare cuenta (01/12/2026, ya actualizada) que el 30/11 se publicaron trabajos teóricos sobre problemas de retículos (base de ML-KEM y ML-DSA) y concluye que no hay amenaza práctica hoy (hardware inexistente, costo computacional astronómico). No lo verificamos por nuestra cuenta. https://blog.cloudflare.com/pq-is-still-safe
- Meta (mayo 2024) empezó a pasar su TLS a intercambio híbrido ML-KEM + X25519 en su biblioteca Fizz; es una nota de ingeniería general, no dice que la API de WhatsApp Cloud lo tenga. https://engineering.fb.com/2024/05/22/security/post-quantum-readiness-tls-pqr-meta/ . La página oficial de privacidad de la Cloud API (16/06/2026) describe cifrado Signal entre usuario y Cloud API, y no menciona poscuántico. https://developers.facebook.com/documentation/business-messaging/whatsapp/data-privacy-and-security

### Inferencias (razonadas, no confirmadas)
- Nuestra cadena de certificados no pasa por P-256, porque Vercel y Railway usan Let's Encrypt con CA de 384 bits. **Hay que comprobarlo con la cadena real.**
- Vercel acelera P-384 en los certificados de servidor porque Google lo "alienta fuertemente"; esa medida es sobre la clave del servidor, no sobre la CA.
- Lo que sale de Vercel hacia otros servicios (n8n, Redis, Mercado Pago, Gemini) quizá no use intercambio híbrido; depende de la versión de Node/OpenSSL del entorno. No verificado.

### Supuestos
- n8n y Evolution API se publican con dominios de Railway o propios con certificado de Railway (Let's Encrypt).
- `REDIS_URL` puede ser TLS (`rediss://`) o no; no se ve el valor (correcto: es secreto). A confirmar.
- Los flujos de n8n (donde también se verifica la firma HMAC) no están en el repo; su criptografía no se inventarió.

---

## 2. Inventario criptográfico del repo

Convenciones: **Cuántico** = ¿lo rompe una computadora cuántica grande? "No" para simétrico y hashes de 256 bits (Grover solo reduce a la mitad los bits efectivos: 256 queda en 128, suficiente). "Sí" para RSA, curvas elípticas y Diffie-Hellman (Shor).

| # | Dónde | Algoritmo | Para qué | Tipo | Cuántico |
|---|---|---|---|---|---|
| 1 | `api/_lib/agente.js` (`firmaN8n`, `firmaValida`) | HMAC-SHA-256, hex, con marca de tiempo (ventana de 5 min) y `timingSafeEqual`. Clave: `N8N_SHARED_SECRET` | Firmar y verificar pedidos entre la web y n8n | Simétrico | No |
| 2 | `api/app/verificar.js` | HMAC-SHA-256 sobre `ts.payload`; `randomUUID` para el id. Clave: `N8N_SHARED_SECRET` (exige 32+ caracteres) | Firmar pedidos de la app hacia n8n | Simétrico | No |
| 3 | `api/_lib/agente.js` (`claveCookie`, `tokenSesion`, `sesionDeToken`) | HMAC-SHA-256 con clave derivada ("cookie-agente-web-v1") + HMAC base64url; `timingSafeEqual`; `randomBytes(16)` para el id de sesión | Cookie de sesión `cm_agente` (HttpOnly, SameSite=Lax, Secure, 180 días) y cabecera de respaldo `X-CM-Sesion` | Simétrico | No |
| 4 | `api/_lib/agente.js` (`nuevoCodigo`) | `randomBytes(6)` sobre alfabeto de 31 símbolos | Código de vinculación con WhatsApp (CM-XXXXXX, ~30 bits) | Aleatorio | No (se protege por límite de intentos, no por tamaño) |
| 5 | `api/agente/confirmar.js` | HMAC-SHA-256 (Standard Webhooks: `id.ts.cuerpo`, base64) con `timingSafeEqual` | Verificar webhooks de pago (Polar) | Simétrico | No |
| 6 | `api/tarjeta.js` | HMAC-SHA-256 con etiqueta "tarjeta-v1", recortado a 128 bits (32 hex); `timingSafeEqual` | Firmar las tarjetas compartibles (que nadie pueda inventar un caso). Clave: la misma familia de secreto compartido | Simétrico | No (un tag de 128 bits no baja por Grover en uso online) |
| 7 | `api/login.js` | `timingSafeEqual` contra `ADMIN_PASSWORD`; límite de 5 intentos por IP cada 15 min (Redis) | Login del panel de administración | Contraseña compartida | No, **pero ver hallazgo A** |
| 8 | `api/observatorio-stats.js` | `timingSafeEqual` del Bearer contra `ADMIN_PASSWORD` | Proteger las estadísticas | Contraseña compartida | No |
| 9 | `api/*` (Redis, `ioredis`) | TLS si `REDIS_URL` es `rediss://` (no verificado) | Datos de sesión, límites, contadores | Asimétrico en TLS | Sí (en el handshake) si hay TLS clásico |
| 10 | `api/_lib/agente.js`, `api/agente/consulta.js` y otras: llamadas `fetch` a n8n (`N8N_VERIFY_URL`, `urlN8n()`) | TLS 1.2/1.3 saliente desde Vercel | Hablar con n8n en Railway | Asimétrico en TLS | Sí si el handshake no es híbrido (no verificado) |
| 11 | `vercel.json` | `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload` | Forzar HTTPS | Política | Neutro |
| 12 | `vercel.json` | CSP estrictas, `X-Frame-Options`, `nosniff`, `Referrer-Policy` | Defensa del navegador | Política | Neutro |
| 13 | `extension/` (`api.js`, `manifest.json`) | Sin criptografía propia. Guarda en `chrome.storage` el token firmado por el servidor. Solo `https://www.cybermobile.com.ar/*`, CSP de extensión `script-src 'self'` | Sesión de la extensión | Depende del TLS | Sí (en TLS) |
| 14 | `admin.html` | Sin criptografía propia. Guarda el token en memoria de la pestaña | Sesión del panel | Depende del TLS | Sí (en TLS) |
| 15 | `agente/agente.js` | Sin criptografía propia. Guarda el token en `localStorage` (`cm_sesion`) | Respaldo de sesión | Depende del TLS | Sí (en TLS) |
| 16 | `.github/workflows/seguridad.yml` | SHA-256 para fijar el binario de gitleaks; acciones fijadas por commit | Cadena de suministro | Hash | No |
| 17 | `package.json` | Dependencias: `@vercel/og` 1.0.1 y `ioredis` ^5.4.1. **Ninguna biblioteca criptográfica propia**; todo es el módulo `crypto` de Node | Núcleo | n/a | n/a |
| 18 | Mercado Pago, Polar, Meta, Gemini, Zoho (no están en el repo) | TLS del proveedor; firmas de webhooks propias de cada uno | Pagos, mensajería, IA, mail | Asimétrico en TLS | Sí (en TLS), en manos del proveedor |

Observaciones:
- **No hay RSA, ECC, JWT firmados con clave pública, ni claves privadas en el repo.** Lo cuánticamente vulnerable está concentrado en TLS, es decir, en lo que corren Vercel, Railway, Meta, Mercado Pago y los navegadores.
- **Un solo secreto madre** (`N8N_SHARED_SECRET`) firma pedidos a n8n, la cookie de sesión y las tarjetas. Para la cookie se deriva una clave aparte por HMAC (bien), pero rotar el secreto invalida todo a la vez y no hay soporte para "clave nueva y vieja a la vez".
- Las etiquetas "tarjeta-v1" y "cookie-agente-web-v1" ya son un buen comienzo de **agilidad criptográfica** (versionado de la firma).
- El flujo de n8n también verifica HMAC, pero está fuera del repo: **no inventariado**.

### Hallazgos de seguridad no cuánticos (encontrados en el inventario)
- **A. `api/login.js` devuelve `ADMIN_PASSWORD` como token** (comentario del código: "el propio ADMIN_PASSWORD como Bearer"). Consecuencia: la contraseña viaja de vuelta en cada login, vive en memoria del navegador y pasa por cada pedido del panel; si se filtra un token se filtra la contraseña, y no hay vencimiento ni revocación. Mejor: token de sesión firmado, con vencimiento corto y distinto de la contraseña. **Necesita tu aprobación** (es cambio de código; no se aplicó).
- **B. `safeEqual` de `login.js` y `observatorio-stats.js` devuelve falso antes de comparar si los largos difieren.** Filtra el largo de la clave. Riesgo bajo; se arregla comparando hashes de ambos lados. Mismo trámite.
- **C. Rotación de claves de n8n expuestas** (fila 2026-12-04-claves-n8n-expuestas del panel): no pudimos leer esa fila desde este entorno; la tratamos como la medida más urgente según tu pedido. Ver también el incidente de Railway del 21/10 en `scripts/memoria/08-seguridad.md` (rotación todavía pendiente).

---

## 3. Proveedores y terminación TLS

| Proveedor | ¿Intercambio híbrido X25519MLKEM768? | Fuente y fecha | Estado |
|---|---|---|---|
| **Vercel** (web, `api/`) | **Sí, ofrecido** en los handshakes TLS. Chrome 131+, Firefox 132+, Safari 26+ lo negocian solo. Sin costo. **Confirmado por escaneo externo (SSL Labs, 04/12/2026) en cybermobile.com.ar** | Docs "Encryption and TLS" (act. 15/09/2026), changelog "Vercel now supports post-quantum cryptography" y sección 8 | Documentado y medido desde afuera. Falta solo tu comprobación manual desde tu navegador |
| **Vercel, certificados** | Certificados de servidor: Rauch dice que ya habilitaron P-384 en Hobby y 50% de emisiones nuevas (04/12). Emite vía Let's Encrypt (docs) | Tuit 04/12/2026; docs Vercel | Dato de un tuit del CEO; no es documentación. Plan Vercel de Cyber Mobile: no verificado |
| **Railway** (n8n, Evolution, Redis, Postgres) | **No verificado.** Sin documentación oficial sobre poscuántico. Certificados Let's Encrypt ECDSA, 90 días | docs.railway.com (leída 04/12/2026) | Preguntar a Railway |
| **Cloudflare** | Sí por defecto entre visitante y Cloudflare desde 2022, sin costo adicional (incluido el plan gratis, según su comunicación). Soporta híbrido hacia el origen si el origen lo soporta | Blog 03/12/2026; developers.cloudflare.com | Ver abajo: no recomendado delante de Vercel hoy |
| **Meta, WhatsApp Cloud API** | **No verificado** para la API. Meta pasó su biblioteca TLS interna a híbrido (2024). La doc de la API habla de protocolo Signal, sin mención poscuántica | engineering.fb.com 22/05/2024; developers.facebook.com (16/06/2026) | Preguntar a Meta. Nosotros usamos Evolution API sobre la API oficial: dos eslabones |
| **Mercado Pago** | **No verificado.** No hallamos documentación oficial; las búsquedas dieron notas generales (por ejemplo, sobre pagos en España y Portugal) que no hablan de MP | búsqueda 04/12/2026 | Preguntar a MP |
| **Polar** (webhooks de pago de la extensión), **Zoho**, **Gemini** | No investigados | n/a | No verificado |

### ¿Sirve poner Cloudflare delante del sitio? ¿Cuánto cuesta?
- Hecho: Cloudflare da el cifrado poscuántico visitante-Cloudflare por defecto y sin costo extra, también en el plan gratis (su comunicado del 03/12 y su página de PQC).
- Inferencia: **hoy no suma para la web**, porque Vercel ya ofrece X25519MLKEM768 al visitante. Poner Cloudflare agrega una pieza, cambia el DNS y complica los certificados (Railway indica configuraciones específicas con el proxy). Cloudflare gana valor si lo ponemos delante de **n8n y Evolution en Railway**, donde no hay evidencia de soporte poscuántico: visitante (o webhook entrante)-Cloudflare sería poscuántico, y Cloudflare-Railway quedaría clásico (la doc de Railway exige modo SSL "Full", no "Full strict", con el proxy). Es una opción a evaluar, **no una recomendación firme**; implica tocar DNS y necesita tu aprobación. Costo: USD 0 en el plan gratis.
- Importante: los webhooks que llegan a n8n vienen de Meta/Evolution/MP: ellos eligen el handshake, no nosotros. Poner Cloudflare delante solo mejora lo que se negocia con quien ya soporte PQ.

### Escáner externo (comprobación desde afuera)
- Existe y es utilizable con Firecrawl: la API pública de **Qualys SSL Labs** (`api.ssllabs.com`, motor 2.4.3) escanea un dominio desde afuera y devuelve cadena de certificados, versiones de TLS y cipher suites. Lo disparamos hoy, 04/12/2026, contra cybermobile.com.ar (escaneo público de solo lectura). Resultado en la sección 8: **informa los grupos de intercambio y confirma X25519MLKEM768**. Aun así, el escáner mide lo que el servidor ofrece, no lo que tu navegador negocia: la comprobación manual sigue siendo el cierre.
- Alternativas manuales de 1 minuto (más confiables para el intercambio de claves): Chrome, F12, pestaña **Seguridad** (Security), "Conexión", **"Key exchange group"** debe decir **X25519MLKEM768** (o equivalente). Alternativa: `openssl s_client -connect cybermobile.com.ar:443 -servername cybermobile.com.ar -tls1_3 -groups X25519MLKEM768 -brief` (OpenSSL 3.5 o superior). También sirve la página de Cloudflare Radar para ver si TU navegador soporta PQ: https://radar.cloudflare.com/post-quantum
- Desde este contenedor **no** se puede probar el handshake real (el proxy intercepta TLS): no se intentó ni se da por probado.

---

## 4. Lo que cambia para el negocio

### Preguntas que pueden hacer bancos y cooperativas del piloto B2B y cómo responder hoy (con honestidad)
| Pregunta probable | Respuesta honesta hoy |
|---|---|
| ¿Tienen inventario de criptografía? | Sí, del código propio (este informe): HMAC-SHA-256 y números aleatorios del sistema; sin RSA/ECC propios; sin claves privadas en el repositorio. Pendiente: inventario del flujo de n8n. |
| ¿Su sitio y su API soportan intercambio poscuántico (X25519MLKEM768)? | El proveedor del sitio (Vercel) lo ofrece por documentación oficial; lo confirmamos con una prueba de handshake [completar cuando Germán haga la comprobación]. No lo ofrecemos nosotros: lo hereda la plataforma. |
| ¿Usan certificados poscuánticos? | No. Hoy ninguna autoridad pública los emite en forma estándar; se espera a principios de 2027 (Merkle Tree Certificates). Seguimos a Chrome, Let's Encrypt y Cloudflare. |
| ¿Cumplen con la fecha de Chrome del 15/03/2027? | [Completar tras verificar la cadena]. Hoy: sin evidencia de CA con P-256 en nuestra cadena. |
| ¿Qué datos guardan que sirvan "guardar hoy, descifrar mañana"? | Las consultas pasan por TLS; el contenido de lo que se analiza se trata según nuestra política de privacidad (revisarla antes de afirmarlo, regla 15 del CLAUDE.md sobre "no queda almacenado"). Los proveedores de IA y mensajería tienen su propia postura. |
| ¿Tienen plan de migración y agilidad criptográfica? | Sí: plan escrito con fechas (sección 5); firmas versionadas ("-v1") y posibilidad de cambiar sin rehacer el sistema. |
| ¿Sus proveedores (Railway, Meta, Mercado Pago, Zoho) tienen postura PQC? | Consultados el [fecha]; respuestas pendientes. (No inventar respuestas.) |
| ¿Pueden operar con una cadena de proveedores auditada? | Informe de proveedores (sección 3) con "no verificado" donde corresponde. |

Regla: **nunca decir** "somos poscuánticos", "a prueba de computadoras cuánticas" o "cumplimos" una norma. Sí decir: "estamos al día con lo que ofrecen los proveedores, con inventario, plan y fechas".

La NSA/CISA/ASD publicaron una guía de preguntas a proveedores ("Post-quantum questions to ask your vendors", 2026, citada en la guía de la NSA del 01/12): sirve de plantilla para nuestras consultas a Railway, Meta y Mercado Pago, y también para entender qué nos van a preguntar. https://www.cyber.gov.au/publication/post-quantum-questions-to-ask-your-vendors (no la leímos completa hoy).

Nota sobre el piloto: la BCRA "A" 8471 (según `scripts/comercial/piloto-b2b/criterios-y-costos.md`) pide concientización antifraude, no criptografía. No mezclar los dos temas en los mails.

### Contenido público posible (SEO y prensa), sin prometer lo que no hacemos
Guía corta para `/guias` (ceñida a `scripts/guias/generar.mjs`, título ≤60 y descripción ≤155; **propuesta, no se creó**):
- Título: "Criptografía poscuántica: qué es y qué tenés que hacer" (54 caracteres).
- Descripción: "Qué es el riesgo cuántico, por qué se habla de guardar hoy y descifrar mañana y qué medidas toma una pyme ya." (≈112 caracteres).
- Estructura: 1) qué es y qué no (sin alarmismo: las agencias dicen que no hay amenaza inmediata y generalizada); 2) la medida concreta de Chrome del 15/03/2027 y cómo saber si tu sitio está afectado (3 pasos); 3) 5 acciones para una pyme (inventario, TLS 1.3, preguntar a proveedores, actualizar, rotar claves); 4) qué hace y qué no hace Cyber Mobile ("usamos plataformas que ya ofrecen intercambio poscuántico; no es una certificación").
- Gancho de prensa: la fecha del 15/03/2027 y "cómo comprobar tu sitio en 1 minuto". Es verificable y útil, y encaja con "Vera" sin prometer nada.
- Tono de marca (regla 10): serio, sin chistes. Cuidado con las comparaciones de marca (reglas 6): citar a Google, Cloudflare, Let's Encrypt solo como fuentes.
- No decir "gratis", "consultas gratis" ni precios (regla 15 del dueño).

---

## 5. Plan de medidas

Estado de cada medida: **YA** = se puede hacer ya sin riesgo; **APROBACIÓN** = necesita tu OK porque cambia algo; **PROVEEDOR** = depende de un tercero.

| # | Medida | Responsable | Esfuerzo | Costo | Fecha sugerida | Estado |
|---|---|---|---|---|---|---|
| 1 | **Rotar las claves de n8n expuestas** (fila 2026-12-04-claves-n8n-expuestas del panel) y completar la rotación pendiente del incidente de Railway del 21/10 (Mercado Pago, Meta, Evolution, IA). Cargarlas como credenciales de n8n y no en "Config Secretos". Es MÁS URGENTE que todo lo poscuántico | Germán (los pasos exactos los prepara el agente seguridad) | 2 a 4 h | $0 | **ya, esta semana (11/12 como máximo)** | APROBACIÓN |
| 2 | **Comprobación manual de 1 minuto**: Chrome, F12, Seguridad, "Key exchange group" debe decir X25519MLKEM768, para cybermobile.com.ar (el escaneo externo ya lo muestra ofrecido; esto confirma tu navegador) | Germán (1 minuto) | 5 min | $0 | **lunes 07/12** | YA |
| 3 | **Verificar la cadena de certificados** antes de la fecha de Chrome. **Sitio principal: hecho (sección 8, sin CA P-256).** Falta repetir el escaneo para n8n y Evolution (pasanos sus nombres públicos; no figuran en el repo) y otros subdominios. Cualquiera con CA P-256 hay que pedirle al proveedor que reemita | Agentes (seguridad + vera-n8n) y Germán para accesos | 1 h | $0 | **18/12** (plazo duro: antes del 15/03/2027, con margen para reemisión) | YA (verificar); PROVEEDOR (si hay que reemitir) |
| 4 | **Cambiar el token de `api/login.js`** (no devolver `ADMIN_PASSWORD`) por un token de sesión firmado con vencimiento; corregir de paso `safeEqual` | Agente seguridad (código) + tu aprobación | 2 a 3 h | $0 | 18/12 | APROBACIÓN |
| 5 | **Preguntar por escrito a Railway, Meta/Evolution, Mercado Pago, Polar, Zoho y Google (Gemini)**: ¿soportan intercambio X25519MLKEM768?, ¿desde cuándo?, ¿plan de certificados MTC/ML-DSA? Plantilla basada en la guía ASD/CISA/NSA. Los mails a terceros salen desde info@cybermobile.com.ar (regla 9) con firma de Germán | Agente relaciones (borrador); Germán aprueba | 2 h | $0 | borradores 11/12; envío con tu OK | APROBACIÓN, luego PROVEEDOR |
| 6 | **Agilidad criptográfica**: (a) mantener el versionado de las firmas ("-v1", "-v2"); (b) separar secretos por uso (uno para n8n, otro para cookie, otro para tarjetas) y aceptar dos claves a la vez durante una rotación; (c) documentar en un solo archivo qué algoritmo usa cada cosa (tomar la tabla de la sección 2); (d) no hardcodear algoritmos en n8n | Agente seguridad; tu aprobación para cambios de código | 1 a 2 días | $0 | enero 2027 | APROBACIÓN (código); la tabla ya está hecha (YA) |
| 7 | **Inventario continuo**: sumar a `scripts/seguridad/revisar.mjs` un control que detecte nuevos usos de `crypto`, `createHmac`, `createSign`, JWT, RSA, ECDSA, `Math.random` en `api/` y avise en el PR (no bloquea). Y revisar el inventario cada trimestre | Agente seguridad | 3 h | $0 | enero 2027 | APROBACIÓN (modifica el control) |
| 8 | **Inventariar n8n**: qué hace cada flujo con firmas, claves y credenciales (el repo no lo muestra); aprovechar la rotación del punto 1 | Agente vera-n8n (lectura) | 3 h | $0 | 18/12 | YA (solo lectura) |
| 9 | **Confirmar TLS de Redis** (`rediss://`) y cortar el acceso público a Postgres/Redis de Railway si no hace falta (pendiente histórico) | Germán + agente seguridad | 1 h | $0 | 18/12 | APROBACIÓN |
| 10 | **Cloudflare delante de n8n/Evolution (opcional)**: evaluar solo si Railway confirma que no soporta PQC; hoy no sumar Cloudflare delante del sitio web | Germán decide | 2 a 4 h | $0 (plan gratis) | evaluar en enero 2027 | APROBACIÓN |
| 11 | **Certificados poscuánticos (MTC/ML-DSA)**: no hay nada para hacer hoy; seguir los anuncios de Let's Encrypt (objetivo informado: principios de febrero de 2027, sin fecha firme), Chrome y Vercel, y pedir el certificado nuevo cuando exista | Agente seguridad (seguimiento mensual) | 1 h/mes | $0 | revisar 15/01/2027 y 15/02/2027 | PROVEEDOR |
| 12 | **Respuestas tipo para el piloto B2B** (sección 4) cargadas en `scripts/comercial/piloto-b2b/` | Agente comercial | 1 h | $0 | 11/12, con tu OK final | APROBACIÓN (nada se envía sin tu OK) |
| 13 | **Guía pública `/guias`** sobre PQC y la fecha de Chrome, con la estructura propuesta | Agente seo-guias; tu OK por ser público | 3 h | $0 | 18/12 | APROBACIÓN |
| 14 | **Actualizar Node/runtime de Vercel** a una versión con OpenSSL 3.5+ cuando esté disponible, para que las llamadas salientes también puedan ir en híbrido (no verificado qué versión corre hoy) | Agente seguridad (consulta) | 1 h | $0 | enero 2027 | PROVEEDOR / APROBACIÓN |

Ahorro de costos: **todo es $0**. Sin gastos que marcar aparte.

---

## 6. Qué no se pudo verificar
- Si TU navegador negocia realmente X25519MLKEM768 con cybermobile.com.ar. El escaneo externo mide lo que el servidor ofrece; el proxy de este contenedor intercepta TLS y no se intentó el handshake desde acá. Queda la comprobación manual de 1 minuto (medida 2).
- La cadena de certificados de n8n y Evolution (sus dominios no figuran en el repo; medida 3). Para el sitio principal está verificada (sección 8).
- Si Railway, Meta WhatsApp Cloud API, Mercado Pago, Polar, Zoho y Gemini soportan intercambio poscuántico: **no verificado** (medida 5).
- La fila 2026-12-04-claves-n8n-expuestas del panel: no se pudo leer desde acá.
- La criptografía interna de los flujos de n8n (no están en el repo).
- Si `REDIS_URL` usa TLS y qué versión de Node/OpenSSL corre en Vercel.
- La afirmación de Cloudflare sobre los trabajos del 30/11 y la valoración de que no hay amenaza práctica: se cita como dato de Cloudflare, no verificado por nuestra cuenta.
- La página de Mercado Pago o Meta sobre PQC: no encontramos ninguna.
- La hoja de ruta de Chromium del 27/02/2026 que nos pasaste: dato del pedido, no releída hoy.
- El plan de Vercel de Cyber Mobile (Hobby/Pro) y si ya recibió el P-384 que menciona Rauch.

## 7. Cómo leer lo del "cartel rojo"
- Fuente primaria (Google, 03/12/2026): el cartel aparece desde el **15/03/2027** y **solo** para sitios cuya cadena pase por una CA con clave **ECDSA P-256**. Es una medida concreta y con fecha.
- El tuit de Rauch lo llama "websites without post-quantum certificates": **impreciso**. No hay hoy certificados poscuánticos estándar que exigir; lo que Chrome retira es la confianza en CA con P-256.
- Qué hacer: la medida 3 (verificar cadena). Sitio principal: verificado, sin P-256. Falta n8n y Evolution.

## 8. Resultado del escaneo externo (SSL Labs, 04/12/2026)
Escáner: Qualys SSL Labs, API pública (motor 2.4.3), disparado y leído con Firecrawl el 04/12/2026. Mide desde afuera lo que el servidor ofrece; no reemplaza la prueba en tu navegador.

- **Dos IP**: 216.198.79.65 (nota **A+**) y 64.29.17.1 (nota **A**), públicas en el DNS del sitio.
- **Protocolos**: TLS 1.2 y TLS 1.3 (sin versiones viejas).
- **Grupos de intercambio de claves** (en ambas IP, con preferencia del servidor): **X25519MLKEM768** (marcado "PQC"), x25519, secp256r1, secp384r1, secp521r1. En TLS 1.3 las tres suites aparecen con X25519MLKEM768. En TLS 1.2 el intercambio es clásico: esperable, el híbrido solo existe en TLS 1.3.
- **Cadena de certificados** (ninguna CA con P-256):
  1. Hoja: `*.cybermobile.com.ar`, RSA 2048. Vence el **27/01/2027** (renovación automática).
  2. Intermedia: Let's Encrypt "YR1", RSA 2048.
  3. ISRG "Root YR", RSA 2048 (vence 02/09/2028).
  4. Raíz: ISRG Root X1, RSA 4096.
- **Lectura**: la autenticación sigue siendo RSA (vulnerable a una computadora cuántica grande en el futuro), como la de casi toda la web hoy; se resuelve con los certificados MTC/ML-DSA (medida 11). El cifrado de la sesión sí es poscuántico para los navegadores que lo soportan. El certificado es un comodín del dominio; no sabemos si n8n y Evolution cuelgan de él.
- Límite: el escáner no prueba n8n ni Evolution.

---

Equipo de agentes de Cyber Mobile
