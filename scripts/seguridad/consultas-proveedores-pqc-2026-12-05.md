# Consultas a proveedores sobre criptografía poscuántica (05/12/2026)

**Textos listos para copiar y pegar. NO se enviaron.** Quedan para que Germán los apruebe (medida 5 de `informe-pqc-2026-12-04.md`). Todo mail a terceros sale desde info@cybermobile.com.ar (regla 9). Si algún proveedor tiene un formulario de soporte, se pega el mismo texto.

## Cómo usar (5 minutos)
1. Elegí el proveedor y copiá su texto.
2. Pegalo en el canal de soporte o en un mail desde info@cybermobile.com.ar.
3. **No agregues ninguna clave, ID de cuenta ni dato de clientes.** Si piden el número de cuenta, dalo solo en el panel del proveedor.
4. Anotá la fecha de envío para hacer seguimiento a los 10 días hábiles.

## Cuerpo común (se adapta en la primera línea)
Cada texto sigue el mismo orden: quiénes somos, qué usamos, tres preguntas, y la firma.

---

## 1. Railway (hosting de n8n y Evolution API)
**Asunto:** Consulta sobre TLS poscuántico y certificados en dominios *.up.railway.app

Hola, equipo de Railway:

Somos Cyber Mobile (Argentina) y alojamos en Railway nuestro servidor de automatización n8n y un servicio de mensajería. Hacemos una revisión de preparación para criptografía poscuántica. Les consulto:

1. ¿Los dominios *.up.railway.app aceptan el intercambio de claves híbrido **X25519MLKEM768** en TLS 1.3? Si es así, ¿desde cuándo? Si no, ¿hay una fecha prevista?
2. Chrome dejará de confiar en autoridades de certificación con clave ECDSA P-256 desde el **15/03/2027**. ¿Qué cadena de certificados usan hoy para sus dominios y para los dominios propios que conectamos, y confirman que no pasa por una CA con clave P-256?
3. ¿Tienen un plan para certificados poscuánticos (MTC / ML-DSA) y cómo nos afectaría?

Gracias. Quedo atento a su respuesta.

Mg. Germán Aguilar · Cyber Mobile · info@cybermobile.com.ar

---

## 2. Meta / WhatsApp Cloud API
**Asunto:** Consulta: soporte de X25519MLKEM768 y certificados sin CA ECDSA P-256 en la API de WhatsApp Business

Hola, equipo de Meta for Developers / WhatsApp Business Platform:

Somos Cyber Mobile (Argentina) y operamos un agente antiestafas sobre la API de WhatsApp Business. Hacemos una revisión de criptografía poscuántica y quisiera saber:

1. ¿Los endpoints de la Cloud API y de los webhooks aceptan el intercambio de claves híbrido **X25519MLKEM768** en TLS 1.3? ¿Desde cuándo, o con qué fecha prevista?
2. Chrome y otros clientes dejarán de confiar en CA con clave ECDSA P-256 desde el **15/03/2027**. ¿Cuál es el plan de ustedes para los certificados de los endpoints que consumimos y para el de nuestros webhooks entrantes (qué requisitos de certificado exigen de nuestro lado)?
3. ¿Hay documentación oficial o un aviso a desarrolladores sobre esto?

Gracias.

Mg. Germán Aguilar · Cyber Mobile · info@cybermobile.com.ar

---

## 3. Mercado Pago
**Asunto:** Consulta técnica: TLS poscuántico y certificados de la API y de los webhooks

Hola, equipo de Mercado Pago Developers:

Somos Cyber Mobile (Argentina) y cobramos suscripciones con Mercado Pago. Estamos revisando la preparación para criptografía poscuántica. Les consulto:

1. ¿Los endpoints de la API y de los webhooks soportan el intercambio de claves híbrido **X25519MLKEM768** en TLS 1.3? ¿Desde cuándo o con qué fecha prevista?
2. Desde el **15/03/2027** Chrome dejará de confiar en CA con clave ECDSA P-256. ¿Sus certificados públicos pasan por una CA así? ¿Hay un plan de cambio?
3. ¿Hay cambios previstos en la firma de los webhooks o en los requisitos de nuestro endpoint receptor?

Gracias.

Mg. Germán Aguilar · Cyber Mobile · info@cybermobile.com.ar

---

## 4. Polar (pagos de la extensión, fuera de Argentina)
**Asunto:** Question: X25519MLKEM768 support and certificate chain before March 15, 2027

Hello Polar team,

We are Cyber Mobile (Argentina) and use Polar to process payments for a browser extension. We are reviewing our post-quantum readiness and would like to ask:

1. Do your API and webhook endpoints support the hybrid key exchange **X25519MLKEM768** over TLS 1.3? Since when, or what is the expected date?
2. Chrome will stop trusting certificate authorities with an ECDSA P-256 key from **March 15, 2027**. Does your public certificate chain go through such a CA, and is there a migration plan?
3. Are there planned changes to webhook signing (we verify HMAC signatures) or to endpoint requirements on our side?

Thank you.

Mg. Germán Aguilar · Cyber Mobile · info@cybermobile.com.ar

---

## 5. Zoho (Zoho Mail y la cuenta institucional)
**Asunto:** Consulta: TLS poscuántico (X25519MLKEM768) y certificados de Zoho Mail/SMTP

Hola, equipo de Zoho:

Somos Cyber Mobile (Argentina) y usamos Zoho Mail para el correo institucional. Estamos revisando la preparación poscuántica y les consulto:

1. ¿Los servicios web, IMAP/SMTP y la API aceptan el intercambio de claves híbrido **X25519MLKEM768** en TLS 1.3? ¿Desde cuándo o con qué fecha?
2. Desde el **15/03/2027** Chrome dejará de confiar en CA con clave ECDSA P-256. ¿Sus certificados dependen de una CA así? ¿Cuál es el plan?
3. ¿Tienen un plan para certificados poscuánticos (MTC / ML-DSA)?

Gracias.

Mg. Germán Aguilar · Cyber Mobile · info@cybermobile.com.ar

---

## 6. Google (Gemini API / Google AI Studio)
**Asunto:** Consulta: soporte de X25519MLKEM768 y cadena de certificados en la API de Gemini

Hola, equipo de Google AI / Gemini API:

Somos Cyber Mobile (Argentina) y usamos la API de Gemini para un agente antiestafas. Hacemos una revisión de criptografía poscuántica. Les consulto:

1. ¿Los endpoints de la API de Gemini aceptan el intercambio de claves híbrido **X25519MLKEM768** en TLS 1.3 de forma predeterminada? Desde qué fecha, y ¿qué requisitos hay del lado del cliente (versiones de bibliotecas)?
2. Dado el cambio de Chrome del **15/03/2027** sobre CA con clave ECDSA P-256, ¿tienen alguna salvedad o aviso para quienes consumimos la API por servidor?
3. ¿Hay documentación oficial para desarrolladores sobre este tema?

Gracias.

Mg. Germán Aguilar · Cyber Mobile · info@cybermobile.com.ar

---

## Resultados verificados hoy (05/12/2026)

Esta parte NO se manda a los proveedores; es para nuestro registro.

### Dominio *.up.railway.app (n8n y Evolution API)
- Escaneo: Qualys SSL Labs, 05/12/2026.
- **Certificado de hoja:** Let's Encrypt, clave **EC P-256**. Vence el **24/02/2027** y se renueva.
- **Intermedias y raíz:** claves **EC P-384** (YE2, Root YE y la raíz ISRG Root X2).
- **Conclusión:** como la regla de Chrome del **15/03/2027** apunta a **CA con clave P-256** (no a la clave de la hoja), este dominio **no cae** en esa regla. La hoja con P-256 es normal; lo que importa es que la cadena de CA no use P-256.
- Cuidado: la clave P-256 de la hoja puede igual quedar fuera de las recomendaciones a largo plazo de Google ("alienta" migrar claves de servidor fuera de P-256). No es una acción urgente; seguir los anuncios.

### Sitio principal (04/12/2026, informe PQC sección 8)
- cybermobile.com.ar: TLS 1.3 con X25519MLKEM768 en las dos IP; cadena RSA sin CA P-256.

### Sin verificar todavía
- Respuestas de los seis proveedores (no se enviaron las consultas).
- Los dominios propios (si Railway, Zoho o Polar usan un dominio nuestro) y subdominios que no figuran en el repo.
- El estado del intercambio poscuántico en cada proveedor.
