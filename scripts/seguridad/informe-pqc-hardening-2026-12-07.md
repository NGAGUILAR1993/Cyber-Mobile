# Informe PQC + hardening · 07/12/2026

Para: Germán. De: agente de seguridad. Solo lectura: no se tocó código, claves, n8n ni producción. No hay valores de secretos en este informe (solo nombres de variables).

## Resumen para Germán (5 líneas)
1. Hoy no pudimos medir los certificados desde este entorno (la red de la sesión bloquea los hosts de Cyber Mobile y no tiene OpenSSL 3.5). Lo que sabemos del sitio principal viene del escaneo externo del 04/12: sin CA P-256, RSA 2048, intercambio X25519MLKEM768 ofrecido.
2. Del aviso de Chrome (15/03/2027) lo único sin medir son n8n y Evolution en Railway: hay que mirarlos con una prueba de 1 minuto desde tu computadora (comandos abajo).
3. Lo más grave encontrado en el código no es cuántico: el panel de admin devuelve la contraseña como token, y la contraseña se puede adivinar sin límite de intentos por otra puerta (`/api/stats`).
4. Si falta la variable `ADMIN_PASSWORD` en Vercel, el panel de estadísticas queda abierto a cualquiera. Conviene confirmar que está cargada y cerrar ese hueco en el código.
5. Todo lo del repo cuesta $0 y se puede hacer en 1 o 2 sesiones; lo de Railway, Meta y Mercado Pago depende de ellos y de tus respuestas.

## 1. Inventario de hosts y medición

Medición pedida con `openssl s_client` (OpenSSL 3.0.13 local) vía el proxy de la sesión. Resultado: el proxy respondió `403 Forbidden (no rule or network setting allows this host)` para cybermobile.com.ar, www.cybermobile.com.ar y el n8n de Railway; no hay handshake. Además, OpenSSL 3.0.13 no soporta X25519MLKEM768 (hace falta 3.5+), así que aunque hubiera red no se podía probar el intercambio híbrido. No se intentó evadir el proxy.

Leyenda: H = Hecho (medido o fuente leída), I = Inferencia, NM = No medido. Los datos "H (04/12)" vienen del escaneo SSL Labs documentado en `scripts/seguridad/informe-pqc-2026-12-04.md` sección 8; hoy no se repitieron.

| Host | Rol (fuente en el repo) | Clave de hoja | CA e intermedia | Vence | TLS | X25519MLKEM768 |
|---|---|---|---|---|---|---|
| cybermobile.com.ar | Sitio y `api/` en Vercel (`vercel.json`) | H (04/12): RSA 2048, comodín `*.cybermobile.com.ar` | H (04/12): Let's Encrypt "YR1" (RSA 2048) bajo ISRG Root YR y ISRG Root X1; sin P-256 | H (04/12): 27/01/2027, renovación automática (I) | H (04/12): 1.2 y 1.3 | H (04/12): ofrecido en 1.3 (el escáner mide lo que el servidor ofrece, no lo negociado). Hoy NM |
| www.cybermobile.com.ar | Mismo sitio; la extensión y los orígenes CORS usan www (`extension/manifest.json`, `api/_lib/agente.js:56-63`) | I: igual que el apex (comodín) | I: igual | I: igual | I: igual | NM |
| primary-production-3c8ba.up.railway.app | n8n; recibe el formulario de `/servicios` (`servicios/index.html:90`, `vercel.json:201`) y los pedidos firmados de la web | NM. Documentación de Railway (leída 04/12): ECDSA (tamaño NM) | NM. Railway usa Let's Encrypt (doc 04/12); si la hoja es ECDSA la intermedia sería ECDSA de Let's Encrypt, que usa P-384 (I) | NM (90 días, renovación automática según doc) | NM | NM; sin documentación oficial |
| evolution-api-production-bf51.up.railway.app | Evolution API (WhatsApp) (`scripts/memoria/01-arquitectura-detalle.md:19`) | NM | NM | NM | NM | NM |
| Redis y Postgres de Railway | `REDIS_URL` (valor no leído, correcto) | NM | NM | NM | NM, ni si es `rediss://` | NM |
| cdn.jsdelivr.net | Chart.js en `admin.html:17` | NM (tercero) | NM | NM | NM | NM |
| fonts.googleapis.com, fonts.gstatic.com | Tipografías (CSP) | NM (tercero, Google) | NM | NM | NM | NM |
| *.paddle.com, cdn.paddle.com | Pago en `/pagar` (CSP `vercel.json:176`) | NM (tercero) | NM | NM | NM | NM |
| chromewebstore.google.com | Redirect `/chrome` | NM (Google) | NM | NM | NM | NM |

Nota: `CLAUDE.md` dice que el cobro es por Mercado Pago, pero `/pagar` y `api/agente/confirmar.js` hablan de Paddle y Polar. Conviene aclarar qué proveedor está vigente (I, no verificado).

### Comprobación de 1 minuto para vos (ya preparada)
Desde una máquina con OpenSSL 3.5+ o con Chrome:
- Cadena y clave: `openssl s_client -connect HOST:443 -servername HOST -showcerts </dev/null | openssl x509 -noout -text | grep -E "Public Key Algorithm|Public-Key|ASN1 OID|Issuer|Not After"` para los 4 hosts. Alarma si la hoja o alguna intermedia dice `prime256v1` en la CA.
- Intercambio: `openssl s_client -connect HOST:443 -servername HOST -tls1_3 -groups X25519MLKEM768 -brief`.
- Alternativa sin comandos: https://www.ssllabs.com/ssltest/ para cada host público.

## 2. Hallazgos del repo (por prioridad)

### Alta
**H1. `api/login.js:47` devuelve `ADMIN_PASSWORD` como token** (ya detectado el 04/12, hallazgo A). La contraseña vuelve al navegador en cada login, sin vencimiento ni revocación. Cambio: emitir un token firmado con HMAC (`ts.expira.hmac`, clave derivada con una etiqueta nueva, ej. `admin-v1`, de `N8N_SHARED_SECRET` o mejor una variable `ADMIN_TOKEN_SECRET`), vigencia de 1 a 8 h, y verificarlo en `api/observatorio-stats.js:80-84`. Riesgo de romper: bajo-medio (hay que tocar `admin.html:678-697` solo si cambia la forma de la respuesta; se puede mantener el campo `token`).

**H2. Fuerza bruta sin límite contra la contraseña por `api/observatorio-stats.js:80-84`.** El límite de 5 intentos de `login.js` no protege este endpoint: el Bearer se compara antes de cualquier rate limit (el límite de las líneas 117-121 corre después de autenticar y la vista `vera` ni lo tiene). Cualquiera puede probar contraseñas contra `/api/stats` a velocidad de red. Cambio: mover el contador por IP (`rl:obsstats:${ip}`) antes de `safeEqual`, y contar solo los fallos; hacer lo mismo para la vista `vera`. Se resuelve de raíz con H1 (token aleatorio, no la contraseña), pero el límite conviene igual.

**H3. Abre solo si falta `ADMIN_PASSWORD` (fail-open).** `api/observatorio-stats.js:82` hace `safeEqual(token, process.env.ADMIN_PASSWORD || '')`: sin variable cargada y sin cabecera `Authorization`, `''` es igual a `''` y devuelve datos. En `api/login.js:40-41` pasa algo parecido con `ADMIN_USER`/`ADMIN_PASSWORD` vacíos (usuario y clave vacíos serían válidos y el token devuelto sería vacío). Cambio de 2 líneas en cada archivo: `const admin = process.env.ADMIN_PASSWORD || ''; if (admin.length < 16 || !safeEqual(token, admin)) return 401`. Riesgo: ninguno si la variable existe hoy (confirmar en Vercel, sin mostrar el valor).

**H4. Claves de n8n y rotación pendiente (Germán).** Sigue pendiente la rotación del incidente del 21/10 y la fila 2026-12-04-claves-n8n-expuestas del panel (no se pudo leer desde acá). El control del historial devolvió: los nombres de variable como `ADMIN_PASSWORD=` no aparecen asignados en el historial (0 coincidencias) y no hay patrones de claves de proveedores en ningún commit (búsqueda con patrones tipo `sk-`, `AIza`, `APP_USR-`, `ghp_`, `whsec_`). Los archivos agregados al historial no incluyen `.env` ni exportaciones de n8n. Limitación: la búsqueda cubre esos patrones, no todo secreto posible; el control de gitleaks (`.gitleaks.toml`) corre en CI y `node scripts/seguridad/revisar.mjs` dio OK hoy.

### Media
**M1. Sin `package-lock.json`.** `npm audit` no se puede correr (`ENOLOCK`) y las versiones de `ioredis ^5.4.1` pueden variar entre deploys. Cambio: generar y commitear el lockfile (`npm i --package-lock-only`) y agregar `npm audit --audit-level=high` al CI (ya figura en `seguridad.yml` según `08-seguridad.md`; sin lockfile no hay control real). No se pudo medir hoy: dependencias vulnerables. Riesgo: bajo.

**M2. `admin.html:17` carga `https://cdn.jsdelivr.net/npm/chart.js` sin versión fija y sin SRI**, en la página que maneja el token de administración, y la CSP (`vercel.json:151` y `admin.html:6`) permite `'unsafe-inline'` y todo jsdelivr. Si jsdelivr o el paquete se compromete, el atacante ejecuta código con el token. Cambio: copiar `chart.umd.min.js` a `/vendor/` y servirlo con `'self'`, o fijar versión exacta con atributo `integrity` y `crossorigin`; sacar `cdn.jsdelivr.net` de la CSP. Mover el script inline a un archivo para quitar `'unsafe-inline'` de `script-src` (cambio más grande, opcional).

**M3. CSP de la portada con `script-src 'unsafe-inline'` y sin `form-action` ni `upgrade-insecure-requests`** (`vercel.json:226`). `default-src` no cubre `form-action`, así que un formulario inyectado podría enviar a cualquier destino. Cambio de bajo riesgo: agregar `form-action 'self'; object-src 'none'` (y verificar que ninguna página de la portada envíe formularios a otro dominio; `/servicios` ya tiene su CSP propia). Quitar `'unsafe-inline'` requiere moverlo a archivos o usar hashes: tarea aparte.

**M4. HSTS con `preload` e `includeSubDomains` (`vercel.json:242`).** Es correcto si todos los subdominios son HTTPS y no hay planes de usar uno en HTTP; confirmar antes de enviar el dominio a la lista de precarga. No bloquea nada hoy.

**M5. `api/app/verificar.js:60-70`: el límite por IP falla abierto si Redis no responde** (solo registra el error) y el endpoint no valida origen. Es un servicio sin login que reenvía a n8n/IA: riesgo de gasto por abuso. Cambio: devolver 503 o aplicar un límite en memoria cuando Redis falla; evaluar exigir el origen del sitio o de la extensión como en `api/_lib/agente.js:56-63`. Riesgo: medio (podría cortar un uso legítimo desde la app); probar con staging local.

**M6. Webhooks firmados sin protección contra repetición dentro de la ventana de 5 min** (`api/_lib/agente.js:171-175`, `api/agente/confirmar.js:17-27`). No hay registro de ids usados. El impacto es bajo (activar un estado ya activo), pero para el caso de pagos conviene guardar `webhook-id` en Redis con vencimiento de 10 min (`SET NX`) y rechazar repetidos.

### Baja
**B1. `safeEqual` filtra el largo** (`api/login.js:11-16`, `api/observatorio-stats.js:10-14`). Cambio: comparar `sha256(a)` con `sha256(b)` con `timingSafeEqual`. Sin riesgo.

**B2. Tarjetas de caso sin vencimiento** (`api/tarjeta.js:55-65`): la firma es válida para siempre y está recortada a 128 bits (suficiente). Si algún día se necesita revocar, hay que rotar `N8N_SHARED_SECRET`, que invalida todo a la vez. Cambio a futuro: etiqueta `tarjeta-v2` con clave propia (agilidad cripto).

**B3. Un solo secreto madre `N8N_SHARED_SECRET`** firma n8n, cookie y tarjetas (`api/_lib/agente.js:25-28`, `api/tarjeta.js:189`, `api/app/verificar.js`). Separar en tres variables y aceptar dos claves a la vez durante una rotación. La clave de cookie ya se deriva con etiqueta (`agente.js:69`).

**B4. IP del cliente** con el primer valor de `x-forwarded-for` (`api/login.js:28`, `api/track.js:74`, `api/observatorio-stats.js:117`, `api/_lib/agente.js:42`). Detrás de Vercel la cabecera la fija la plataforma, así que es aceptable (I, según el modelo de Vercel; no medido). Mejor leer `x-real-ip` o `x-vercel-forwarded-for`.

**B5. CORS** correcto: lista cerrada de orígenes (apex, www, previews del proyecto, ID de extensión) y `Vary: Origin` en `api/track.js:39-45`. Observación: `api/login.js:23-24` acepta pedidos sin cabecera `Origin`, lo que es normal fuera del navegador; no suma riesgo porque ya hay límite por IP. Sin cambio.

**B6. Faltan encabezados modernos**: `Cross-Origin-Opener-Policy: same-origin` y `Cross-Origin-Resource-Policy: same-origin` en el bloque `/(.*)` (`vercel.json:222`). Probar antes que no rompa imágenes compartidas o el formulario de `/servicios`.

### Cripto propia (ya inventariada el 04/12)
Todo es HMAC-SHA-256 con `timingSafeEqual` en las comparaciones de firmas (`api/_lib/agente.js:81,174`, `api/tarjeta.js:65`, `api/agente/confirmar.js:25`) y `randomBytes` para ids y códigos. No hay `Math.random` en `api/` para seguridad, no hay JWT ni RSA/ECC propios, no hay `Access-Control-Allow-Origin: *`. Sin hallazgos nuevos aquí.

## 3. Qué se arregla desde el repo y qué no

| # | Cambio | Dónde | Riesgo de romper | Depende de |
|---|---|---|---|---|
| 1 | Cerrar fail-open (H3) | `api/observatorio-stats.js:82`, `api/login.js:40-41` | Muy bajo | Repo; Germán confirma que `ADMIN_PASSWORD` y `ADMIN_USER` están cargadas |
| 2 | Rate limit antes de comparar (H2) | `api/observatorio-stats.js:78-121` | Bajo | Repo |
| 3 | Token de sesión firmado (H1) y `safeEqual` por hash (B1) | `api/login.js`, `api/observatorio-stats.js`, probar `admin.html` | Bajo-medio | Repo + OK de Germán |
| 4 | Chart.js local o con SRI (M2) | `admin.html:17`, `vercel.json:151` | Bajo | Repo |
| 5 | `form-action` y `object-src` en la CSP general (M3); COOP/CORP (B6) | `vercel.json:226` | Bajo; probar en `scripts/staging/` | Repo |
| 6 | Lockfile + audit real (M1) | `package-lock.json`, `seguridad.yml` | Bajo | Repo |
| 7 | Anti-repetición de webhooks (M6) | `api/agente/confirmar.js`, `api/_lib/agente.js` | Bajo | Repo |
| 8 | Falla cerrada del límite en verificar (M5) | `api/app/verificar.js:60-70` | Medio | Repo + pruebas |
| 9 | Separar secretos (B3), etiquetas v2 (B2) | `api/_lib/agente.js`, `api/tarjeta.js`, `api/app/verificar.js` | Medio (rotación coordinada con n8n) | Repo + Germán + vera-n8n |
| 10 | Revisar la cadena de certificados de n8n y Evolution; reemisión si hay CA P-256 | Railway | n/a | Proveedor (Railway) y Germán |
| 11 | Soporte híbrido y MTC en Railway, Meta, Mercado Pago/Paddle/Polar, Zoho | Proveedores | n/a | Proveedores |
| 12 | Rotar claves expuestas y mover credenciales a n8n; cerrar acceso público a Postgres/Redis; confirmar `rediss://` | Railway, n8n | n/a | Germán |
| 13 | Cliente ACME y MTC | Vercel y Railway gestionan los certificados: no hay cliente ACME propio en el repo (revisados `api/`, `.github/`, `scripts/seguridad/`) | n/a | Proveedor; seguir anuncios de Let's Encrypt (febrero 2027) |

Checklist de Chrome contra lo medido:
1. Cadena con CA P-256: sitio principal sin P-256 (H, 04/12); n8n y Evolution NM.
2. Claves de servidor P-256 a P-384 o RSA 3072: hoja del sitio es RSA 2048 (H, 04/12), la CA lo gestiona Vercel; el aviso de Chrome es sobre la CA, no sobre esta clave. n8n/Evolution NM.
3. Intercambio X25519MLKEM768: ofrecido por Vercel (H, 04/12); Railway NM.
4. Cliente ACME y MTC: no hay cliente propio; depende de Vercel y Railway. Let's Encrypt apunta a febrero 2027 (fuente de la tarea y del informe del 04/12, sin fecha firme).

Aclaración de fuentes: lo de DMNTR es un hilo público no confirmado; la fecha 15/03/2027, la recomendación de Let's Encrypt (P-384 / RSA 3072, MTC a febrero 2027) y el plan de Cloudflare 2027 vienen de la fuente oficial citada en el pedido y en el informe del 04/12; no se revisaron de nuevo hoy por falta de red.

## 4. Plan con fechas
- **Esta semana, hasta el 11/12:** Germán corre la comprobación de 1 minuto sobre los 4 hosts y pasa los resultados; confirma que `ADMIN_PASSWORD` y `ADMIN_USER` existen en Vercel; arranca la rotación de claves (H4). Seguridad prepara el PR con cambios 1, 2, 4, 5 y 6 (rama `claude/web-improvements-cyber-app-kq7rww`, esperar `seguridad.yml` en verde).
- **Hasta el 18/12:** cambio 3 (token firmado) y 7 (anti-repetición) con tu OK; si algún host muestra CA con P-256, pedir reemisión a Railway.
- **Enero 2027:** cambios 8 y 9, control de uso de `crypto` en `revisar.mjs`, respuestas de los proveedores, runtime de Node con OpenSSL 3.5+ para llamadas salientes. Revisión mensual: 15/01/2027.
- **Febrero 2027 (Let's Encrypt, MTC):** revisión el 15/02/2027 de disponibilidad de MTC en Vercel y Railway. Nada que hacer del lado del repo salvo no fijar algoritmos de certificado.
- **Hasta el 15/03/2027 (aviso de Chrome):** verificación final de cadena de todos los hosts el 01/03/2027; margen de 2 semanas para reemisiones.

## 5. Qué no se pudo medir
- Clave de hoja, CA, vencimiento, TLS e intercambio de TODOS los hosts en esta sesión (proxy 403 y OpenSSL 3.0.13 sin ML-KEM). Los datos del sitio principal son del 04/12.
- n8n, Evolution, Redis y Postgres de Railway, y los terceros (jsdelivr, Google, Paddle).
- Dependencias vulnerables: sin lockfile no corre `npm audit`.
- Si `ADMIN_PASSWORD`, `ADMIN_USER`, `N8N_SHARED_SECRET` están cargadas y con qué largo (no se leen secretos).
- Criptografía interna de los flujos de n8n (no están en el repo).
- Plan de Vercel y versión de Node en producción.
- Historial: solo se buscaron patrones comunes de claves; no se hizo un barrido completo con gitleaks sobre las 192 commits (corre en CI).

## 6. Qué hace falta de Germán
1. Correr la comprobación de 1 minuto (sección 1) sobre los 4 hosts y pasar el resultado (sin pegar claves).
2. Confirmar que `ADMIN_PASSWORD` y `ADMIN_USER` están cargadas en Vercel (solo decir sí o no).
3. Autorizar el PR de hardening (cambios 1 a 7) y, aparte, el cambio del token (3).
4. Rotar las claves pendientes y cortar el acceso público a Postgres/Redis en Railway; confirmar si `REDIS_URL` usa `rediss://`.
5. Aclarar qué proveedor de pago está vigente (Mercado Pago, Paddle o Polar) para consultarle por PQC.
6. Aprobar los mails a Railway, Meta/Evolution y pagos (salen de info@cybermobile.com.ar, borradores ya preparados).
