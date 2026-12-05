# Guía para rotar las claves (05/12/2026)

Para Germán. Pensada para hacerla en tandas de 15 minutos. **Documento interno. No contiene ninguna clave ni valor.**

## Por qué hay que hacerlo
1. El historial de ejecuciones de n8n guarda las claves del nodo **"Config Secretos"** en cada ítem (`scripts/memoria/10-estado-20-10-y-pendientes.md`). Quien tenga acceso a n8n o a su base puede leerlas.
2. Railway avisó el **21/10** que el espacio "Staff IA" tenía variables con el patrón que buscó un atacante y que no sabe si se descifraron. Pidió rotar todo lo cargado antes de esa fecha (`scripts/memoria/08-seguridad.md`).
3. Desde entonces **no se rotó nada**. Hasta que no se rote, las claves viejas siguen sirviendo para quien las tenga.

Cambiar la clave en el proveedor es lo que la deja inútil. Sacar el nodo de n8n solo evita que se vuelvan a guardar.

## Cómo se trabaja (reparto)
- **Germán:** entra al proveedor con su usuario, genera la clave nueva y revoca la vieja.
- **Agentes (`vera-n8n` y `seguridad`):** cargan la credencial en n8n, reemplazan el uso en los flujos, sacan el nodo "Config Secretos" y prueban que Vera responde.
- **La clave nueva viaja sola del proveedor al lugar donde se carga.** Germán está presente solo para pasarla por el **canal seguro del proveedor o del propio n8n** (el campo de credencial que se abre en pantalla). Nunca por chat, mail ni repo.

## Qué NO hacer
1. **No pegar claves en el chat** con Claude ni con nadie, aunque sea "para que la cargue".
2. **No mandarlas por mail ni por WhatsApp**, ni a vos mismo.
3. **No guardarlas en el repo**, ni en un `.md`, `.json` o `.env` que se suba. `seguridad.yml` bloquea exportaciones de n8n y claves, pero no es excusa para probar.
4. **No sacar una clave vieja antes de probar la nueva.** El orden es: generar, cargar, probar, recién ahí revocar.
5. **No rotar todo el mismo día sin parar.** Una por vez, probando Vera entre una y otra.
6. **No sacar la captura de una pantalla que muestre la clave** (se puede ver una sola vez al crearla). Si pasó, revocarla y generar otra.
7. **No rotar en horario pico** (lunes 19:00 sale la alerta; evitar ese rato).

## Prueba estándar "Vera sigue respondiendo" (se repite después de cada rotación)
1. Desde tu WhatsApp, mandale a Vera (+54 9 11 7059-8505) un link cualquiera de prueba (por ejemplo `https://example.com`).
2. Tiene que contestar con semáforo en menos de 1 minuto.
3. Mandale un CBU de prueba y una captura. Tiene que contestar también.
4. Probá la web: `cybermobile.com.ar/agente`.
5. Si no responde: **no revoques la clave vieja.** Avisá a `vera-n8n`; se vuelve a la credencial anterior.

## Orden de trabajo (de mayor a menor riesgo y alcance)

Aviso sobre los menús: en este documento **no pude verificar los menús exactos de cada proveedor contra su documentación oficial** (no hubo consulta web en la preparación). Donde pongo una ruta, es la habitual y está marcada **(verificar)**. Los paneles cambian de nombre seguido; si no aparece, buscar "API keys" o "Tokens" en el panel.

### Tanda 1: las 3 críticas (dan acceso a dinero o a WhatsApp). Unos 45 a 60 min en total

#### 1. Mercado Pago (dinero)
- **Riesgo si no se rota:** alto. El token de acceso permite cobrar, ver pagos y suscripciones.
- **Dónde se genera:** panel de desarrolladores de Mercado Pago, en "Tus integraciones", la aplicación de Vera, credenciales de producción; se renueva el Access Token (verificar). Si hay clave secreta de webhooks, renovarla también.
- **Dónde la usa Cyber Mobile:** n8n (flujo principal `fFoGJZEQRy0g6Dt1` y Notificaciones MercadoPago `SYGmCSiIzwn9CeQr`), como credencial.
- **Cómo probar:** que el link de pago de un plan se genere y que una notificación de prueba llegue al flujo de Notificaciones.
- **Cómo revocar la vieja:** al renovar el Access Token, el anterior queda inválido según el panel (verificar el plazo de gracia).
- **Riesgo si sale mal:** pagos y suscripciones nuevas fallan hasta cargar la clave. Hacerlo con pocos movimientos.
- **Tiempo:** 20 min (Germán 8, agentes 12).
- **Reparto:** Germán genera; agentes cargan y quitan el nodo.

#### 2. Meta / WhatsApp Cloud API (el canal de Vera)
- **Riesgo si no se rota:** alto. Con el token se pueden mandar mensajes con el número de Vera y leer la cuenta.
- **Dónde se genera:** Meta for Developers, la app de Vera, WhatsApp, configuración de la API; lo ideal es un **token permanente de usuario del sistema** creado en Meta Business Suite, Configuración del negocio, Usuarios del sistema (verificar). Revisar también el **secreto de la app** y el token de verificación del webhook.
- **Dónde la usa Cyber Mobile:** a través de Evolution API (ver abajo) y, si hay envíos directos, en n8n como credencial.
- **Cómo probar:** mensaje a Vera y respuesta (prueba estándar). Probar también con un número que no sea el tuyo.
- **Cómo revocar la vieja:** borrar el token anterior en el usuario del sistema o regenerar el secreto de la app (verificar).
- **Riesgo si sale mal:** Vera deja de contestar por WhatsApp. Es el peor caso: probar enseguida.
- **Tiempo:** 25 min (Germán 12, agentes 13).
- **Reparto:** Germán genera; agentes cargan.

#### 3. Evolution API (puente de WhatsApp en Railway)
- **Riesgo si no se rota:** alto. La clave global de Evolution permite manejar la instancia de WhatsApp (enviar, leer, desconectar).
- **Dónde se genera:** no hay un panel del proveedor: es una variable del servicio en Railway (la clave de autenticación de la API). Se cambia en las variables del servicio de Evolution en Railway y se redespliega (verificar el nombre exacto de la variable en la documentación de Evolution).
- **Dónde la usa Cyber Mobile:** n8n (flujos que envían y reciben por Evolution), como credencial de encabezado.
- **Cómo probar:** prueba estándar.
- **Cómo revocar la vieja:** al cambiar la variable y redesplegar, la anterior deja de valer.
- **Riesgo si sale mal:** Vera queda muda hasta que n8n use la nueva. Cambiar la variable y la credencial en n8n en la misma ventana de 10 minutos.
- **Tiempo:** 20 min (Germán 8, agentes 12).
- **Reparto:** Germán cambia la variable en Railway; agentes actualizan n8n.

### Tanda 2: acceso a la infraestructura (una sola de estas puede ser peor que las 3 anteriores). Unos 40 min

#### 4. Railway: contraseña y 2FA
- **Riesgo si no se rota:** alto. Es la cuenta que aloja n8n, Evolution, Postgres y Redis. Entrar ahí equivale a tener todas las variables.
- **Dónde:** Railway, Account Settings, Security / Two-Factor (verificar). Cambiar contraseña, activar **2FA con app autenticadora** y revisar los tokens de API y las sesiones activas (revocar las que no reconozcas).
- **Dónde la usa Cyber Mobile:** no se carga en ningún lado; es tu acceso.
- **Cómo probar:** cerrar sesión y volver a entrar con el 2FA.
- **Cómo revocar la vieja:** el cambio de contraseña invalida la anterior; cerrar todas las sesiones.
- **Riesgo si sale mal:** quedarte afuera. **Guardar los códigos de recuperación fuera de la computadora** (papel o gestor de contraseñas).
- **Tiempo:** 15 min. **Reparto:** solo Germán.

#### 5. Postgres y Redis (Railway)
- **Riesgo si no se rota:** alto en Postgres (base de n8n, guarda el historial con las claves), medio en Redis (contadores y datos del sitio; el sitio lo usa por `REDIS_URL` en Vercel).
- **Dónde:** servicio de la base en Railway, Variables / Settings. Rotar la contraseña y **cortar el acceso público** (quitar el dominio/proxy TCP público) si no se usa desde afuera (verificar si algo externo la necesita). Pendiente desde el 23/10.
- **Dónde la usa Cyber Mobile:** Postgres: n8n, por variables internas de Railway. Redis: variable `REDIS_URL` en Vercel y n8n.
- **Cómo probar:** que n8n arranque y ejecute un flujo; que el sitio muestre `/observatorio` y el contador de clics funcione.
- **Cómo revocar la vieja:** la contraseña nueva reemplaza a la vieja; en Vercel hay que actualizar `REDIS_URL` y redesplegar (esto lo hace Germán o un agente con él presente, sin pegar el valor).
- **Riesgo si sale mal:** n8n no arranca o el sitio pierde Redis. **Hacer una copia de seguridad de n8n antes** (exportar los flujos a un lugar privado, nunca al repo).
- **Tiempo:** 25 min. **Reparto:** Germán cambia en Railway; agentes verifican n8n.

### Tanda 3: IA y herramientas (dinero por uso, no acceso a clientes). Unos 40 min

#### 6. GitHub
- **Riesgo si no se rota:** medio a alto: acceso al código y a los secretos de Actions; una clave puede dejar publicar al sitio.
- **Dónde:** GitHub, Settings, Developer settings, Personal access tokens; y Settings, Security (2FA); y en el repo, Settings, Secrets and variables, Actions (verificar). Revisar claves SSH, apps autorizadas y sesiones.
- **Dónde la usa Cyber Mobile:** secretos de GitHub Actions y, si existe, algún token en n8n (por ejemplo para actualizar `datos.json`).
- **Cómo probar:** que corra `seguridad.yml` en un push y que el flujo del Observatorio pueda escribir.
- **Cómo revocar la vieja:** borrar el token en la lista.
- **Riesgo si sale mal:** el Observatorio no se actualiza solo (se ve el lunes).
- **Tiempo:** 15 min. **Reparto:** Germán genera y revisa; agentes cargan.

#### 7. OpenAI
- **Dónde:** plataforma de OpenAI, API keys (verificar). Crear la nueva con permisos acotados y un límite de gasto; borrar la vieja.
- **Dónde la usa:** n8n, credencial en los nodos que la usan.
- **Riesgo si no se rota:** medio (gasto ajeno). **Si sale mal:** algún análisis de audio o imagen falla. **Prueba:** mandar un audio a Vera.
- **Tiempo:** 8 min. **Reparto:** Germán genera; agentes cargan.

#### 8. Gemini (Google AI Studio)
- **Dónde:** Google AI Studio, "Get API key" (verificar). Crear una nueva y eliminar la anterior.
- **Dónde la usa:** n8n, credencial del modelo principal de Vera.
- **Riesgo si no se rota:** medio a alto (es el motor de análisis; gasto ajeno). **Si sale mal:** Vera no analiza. **Prueba estándar.**
- **Tiempo:** 8 min. **Reparto:** Germán genera; agentes cargan.

#### 9. VirusTotal
- **Dónde:** VirusTotal, perfil, API key (verificar). Se puede regenerar desde ahí.
- **Dónde la usa:** n8n, nodo `verificar_url_virustotal`.
- **Riesgo si no se rota:** bajo (consumo de la cuota). **Si sale mal:** Vera sigue con Cloudflare y PhishStats, pero sin VirusTotal. **Prueba:** un link y mirar que el análisis lo mencione.
- **Tiempo:** 5 min. **Reparto:** Germán genera; agentes cargan.

#### 10. Tavily
- **Dónde:** panel de Tavily, API keys (verificar). Crear una y borrar la anterior.
- **Dónde la usa:** n8n, búsquedas de Vera (por ejemplo para reconocer una marca).
- **Riesgo si no se rota:** bajo. **Si sale mal:** algunas búsquedas fallan. **Prueba:** una consulta sobre una marca.
- **Tiempo:** 5 min. **Reparto:** Germán genera; agentes cargan.

#### 11. ElevenLabs
- **Dónde:** ElevenLabs, perfil, API keys (verificar). Crear una nueva y borrar la anterior.
- **Dónde la usa:** n8n, si se generan audios (confirmar en los flujos si todavía se usa; si no, solo borrar la clave).
- **Riesgo si no se rota:** bajo (consumo). **Prueba:** un caso que genere audio, si existe.
- **Tiempo:** 5 min. **Reparto:** Germán genera; agentes cargan o confirman que no se usa.

### Tanda 4: correo
#### 12. Contraseña SMTP de info@cybermobile.com.ar (Zoho)
- **Riesgo si no se rota:** medio a alto: con esa cuenta se pueden mandar mails como la empresa (regla 9: todo mail a terceros sale de ahí).
- **Dónde:** Zoho Mail, Mi cuenta, Seguridad, **contraseña de aplicación** (verificar). Generar una de aplicación nueva, revocar la anterior, activar 2FA. Los mails de n8n están caídos desde el 09/11 (Railway bloquea SMTP): cuando se haga la credencial OAuth de Zoho en n8n, ya queda sin contraseña guardada.
- **Dónde la usa Cyber Mobile:** n8n (hoy sin efecto por el bloqueo), y el conector de Zoho de los agentes.
- **Cómo probar:** mandar un mail de prueba a vos mismo desde Zoho y revisar que llegue.
- **Riesgo si sale mal:** el conector de los agentes puede pedir reautorizar. **Tiempo:** 10 min. **Reparto:** solo Germán.

## Plan sugerido
| Cuándo | Qué | Minutos |
|---|---|---|
| Lunes 07/12 | Tanda 1 (Mercado Pago, Meta, Evolution), empezando por Evolution y Meta juntas si Vera está tranquila | 60 |
| Martes 08/12 | Tanda 2 (Railway 2FA, Postgres, Redis) | 40 |
| Miércoles 09/12 | Tanda 3 y 4 | 70 |
| Total | | unos 170 min en 3 sesiones |

Si solo hay 15 minutos: **Railway contraseña y 2FA (punto 4)**. Es la llave de todo lo demás y no rompe nada.

## Cierre de cada rotación (agentes)
1. Anotar en `scripts/seguridad/` solo fecha y proveedor rotado (sin valores).
2. Cuando estén todas las claves como credenciales de n8n, **quitar el nodo "Config Secretos"** de los flujos y revisar que el historial de ejecuciones viejo se elimine o se purgue.
3. Actualizar `scripts/memoria/08-seguridad.md` y el resumen del `CLAUDE.md`.

## Qué no pude verificar
- Los menús exactos y plazos de gracia de cada proveedor (marcados "verificar").
- Qué claves usa cada flujo hoy. El detalle sale de `list_credentials` y del nodo "Config Secretos", y lo revisa `vera-n8n` antes de empezar.
- Si hay claves de otros proveedores en n8n que no figuran en esta lista.
