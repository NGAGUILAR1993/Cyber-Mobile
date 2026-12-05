# Foro comunitario de estafas conectado a Vera: análisis de viabilidad (03/12/2026)

Pedido de Germán: analizar la viabilidad de abrir un foro de estafas abierto a la comunidad, alimentado por el asistente. La gente encuentra una estafa con Vera, y si Vera la confirma, se publica sola. Con botones para compartir a la familia y a amigos, botones para suscribirse y todo lo que convenga. **No implementar:** analizar, y proponer un modelo de alta calidad (creativo, seguro, confiable, fácil de usar, moderno y de aspecto "ciber pero amigable").

Convención: **Hecho** (con fuente) · **Inferencia** · **Supuesto**. Fuentes al final. Consultadas el 03/12/2026. Lo legal es orientación, no asesoramiento: hace falta un abogado.

## 1. Conclusión

1. **La idea es buena, pero tal como está planteada (un foro abierto con publicación automática) tiene dos problemas serios hoy:** (a) no hay comunidad que lo llene, y (b) el riesgo legal de publicar automáticamente "esto es una estafa" sobre terceros es alto.
2. **Lo viable y valioso es un "registro público de alertas verificadas"**, moderado y automático, que se alimenta de Vera y del Observatorio, con botones para compartir y suscribirse. El "foro" con comentarios y hilos libres es un paso posterior, si es que llega.
3. **Es el activo más conectado con el negocio B2B:** una base local de estafas permite vender a las entidades "alertas de suplantación de tu marca". Es la lógica de Whoscall (el activo es la base de datos local) que ya identificó la asesoría del 01/12.
4. **Recomendación:** empezar por una fase 0 de solo lectura y muy barata, medir, y sumar la contribución de la comunidad solo cuando haya volumen. Detalle en la sección 7.

## 2. Por qué es atractivo (lo que gana Cyber Mobile)

| Beneficio | Fundamento |
|---|---|
| **Distribución viral por WhatsApp** | En Argentina las alertas se reenvían a grupos de familia. Cada alerta con botón "compartir por WhatsApp" y un "Verificá con Vera" (`/vera?o=foro`) es una vía de entrada. Hoy entra cerca de 1 persona por semana por WhatsApp (informes de Vera del 21/10 al 02/12). *Inferencia.* |
| **Contenido que Google lee** | Cada alerta es una página indexable. Search Console registró 5 clics y 596 impresiones en 28 días (24/11): hace falta más superficie. El Observatorio ya tiene una ficha por estafa (`/observatorio/<slug>`). *Inferencia.* |
| **Base de datos propia** | Cuantas más alertas confirmadas, mejor detección. Es el "foso" que usa Whoscall (66% de sus ingresos son B2C, según su presentación a inversores del 13/11/2025; el activo es la base local). |
| **Producto para entidades** | Alerta a una cooperativa o banco cuando circula una estafa que imita su marca: es lo que justifica una suscripción de organización (modelo Háblalo). *Inferencia.* |
| **Confianza** | Vera puede responder "esto ya fue reportado por 12 personas: [link]". Es una prueba visible de que no es una opinión de una IA. |

## 3. Por qué hay que ir con cuidado

### 3.1 El foro vacío es peor que no tener foro
- **Hecho:** entran unas 5 a 6 personas nuevas por WhatsApp en 7 semanas, 0 consultas en la web y la extensión la última semana, y 107 seguidores en Instagram con alcance diario de 0 a 5 cuentas (Windsor, 02/12).
- **Inferencia:** con ese volumen, la comunidad aportaría casi nada. Un foro con pocas publicaciones transmite abandono.
- **Salida:** sembrar con contenido ya existente (Observatorio, casos 🔴 verificados de Vera, casos reales de fuentes oficiales) y publicar como "registro de alertas", no como foro.

### 3.2 Publicar automáticamente "esto es una estafa" es publicar nosotros
- **Hecho:** en Argentina, la Corte Suprema (Rodríguez c/ Google, 2014) limitó la responsabilidad de los intermediarios por contenido de terceros: exigió, en general, notificación judicial o administrativa para actuar, con excepciones para contenido manifiestamente ilícito. Se menciona en varios análisis jurídicos que encontré; no leí el fallo completo.
- **Inferencia importante:** si Vera "confirma" y el sistema publica solo, el contenido deja de ser de un tercero: **es una publicación nuestra**. Nos acercamos a la figura de editor, no de intermediario, y la protección es menor.
- **Riesgos concretos:** publicar el nombre, el teléfono o el CBU de alguien que no es el estafador (una cuenta "mula" es de una víctima de engaño); marcar de estafa a un comercio legítimo por un falso positivo (injurias o calumnias; daño comercial); publicar datos personales del que reporta o de terceros en el texto del mensaje (Ley 25.326, de protección de datos personales; la Agencia de Acceso a la Información Pública exige, entre otras cosas, inscribir las bases de datos y respetar el consentimiento). *Hecho sobre la ley; el alcance aplicado a esto necesita un abogado.*

### 3.3 La verificación automática no es infalible
- **Hecho:** Vera ya cruza VirusTotal, el resolvedor de Cloudflare, PhishStats y antigüedad de dominio (V42 y V43b). Aun así, el 04/11 marcó 🔴 "mail filtrado" a un mail legítimo de Mercado Pago (informe del 04/11).
- **Inferencia:** un 🔴 de Vera no alcanza como criterio único de publicación.

### 3.4 Mecánicas de abuso conocidas
- **Falsos reportes** para perjudicar a un competidor o a una persona.
- **Spam y links maliciosos** puestos como "alerta" para atraer clics.
- **Doxxing:** datos de víctimas dentro de los textos.
- **Inundación** de reportes para ensuciar la base.

## 4. Modelo propuesto (la versión de alta calidad)

**Nombre de trabajo:** "Alertas de la comunidad" (sin chistes ni términos jocosos, regla 10 del dueño). Se ubica en `cybermobile.com.ar/alertas`, junto al Observatorio, que es el ranking mensual y de cifras.

### 4.1 Qué se publica y qué no
- **Se publica:** el tipo de estafa, la marca o entidad suplantada, el dominio falso (sin enlace clickeable), 3 señales para reconocerla, qué hacer, cuántas personas la vieron o reportaron, fecha y provincia si hay.
- **No se publica nunca:** nombres de personas, teléfonos y CBU en texto plano, el mensaje original sin depurar, datos de quien reportó.
- **CBU y teléfonos:** se manejan como **consulta**, no como lista pública. La persona los pega a Vera o en un buscador y obtiene "reportado N veces, última vez el…". Así se protege a quien podría ser una cuenta de paso y se mantiene la utilidad.

### 4.2 Cuándo una alerta se publica sola (confirmación automática)
Todas deben cumplirse:
1. Vera dio 🔴 en el análisis.
2. **Dos señales independientes y objetivas** (por ejemplo: 5 o más motores de VirusTotal o bloqueo del resolvedor de Cloudflare; coincidencia exacta en PhishStats; dominio de menos de 30 días imitando una marca).
3. **Consentimiento explícito de la persona**, pedido por Vera dentro de las 24 horas ("¿Querés que se publique esta alerta de forma anónima para avisar a otros? Respondé SÍ").
4. **Depuración de datos personales** automática (reglas y una pasada de IA) y un filtro de links.
5. **Demora de 24 a 48 horas** y publicación por lotes. Da tiempo para que se junten más reportes y para frenarla.
6. Si es una marca o comercio real, se publica solo el dominio falso y el patrón, nunca una afirmación sobre la empresa legítima.
Quedan para revisión humana: casos sin dos señales objetivas, casos sobre personas, y una muestra aleatoria semanal.

### 4.3 Diseño y experiencia
Objetivo: moderno, de aspecto "ciber" pero amable y legible, para un público que va de jóvenes a jubilados.
- **Visual:** base clara por defecto con modo oscuro; acento turquesa de la marca (`#19e6c4`) y el semáforo 🔴🟡🟢 como lenguaje central. Títulos con la tipografía Anton ya usada por la marca y cuerpo en una sans legible a 17 o 18 px. Contraste AA como mínimo. Tarjetas amplias con bordes suaves, sin efectos de fondo que cansen.
- **Lectura fácil:** lenguaje simple y sin jerga; control de tamaño de letra; "modo lectura fácil" que muestra solo qué es, 3 señales y qué hacer.
- **Tarjeta de alerta:** chip de semáforo; título en lenguaje cotidiano ("Te llaman por WhatsApp y te piden un código"); 3 señales; "qué hacer"; cuántas personas la vieron; botones **Compartir por WhatsApp**, copiar link, enviar por mail y compartir del sistema; **"Verificá con Vera"** (`/vera?o=foro`).
- **Navegación:** inicio con las alertas más recientes y las más compartidas; filtros por tipo (WhatsApp, bancos, tiendas, inversiones, trabajo), provincia y marca imitada; buscador; páginas "Cómo verificar", "Cómo funciona esta página" (transparencia sobre cómo se confirma cada alerta), "Para entidades" y "Pedir que se revise o retire una alerta".
- **Suscripción:** primero un **canal de WhatsApp** de Vera (sin límite de 24 horas ni plantillas), después un resumen semanal por mail con doble confirmación y baja en un clic. *Dependencia:* los mails de n8n están caídos desde el 09/11 por el bloqueo de SMTP de Railway; hace falta un proveedor por API.
- **Entidades:** módulo opcional "alertas que imitan a tu marca", con aviso al contacto de la entidad cuando se publica una. Es el vínculo con el piloto B2B.

### 4.4 Cómo se conecta con el asistente
1. Después de un 🔴, Vera pide el consentimiento (dentro de las 24 horas, sin costo).
2. Si la persona acepta, n8n arma un registro depurado (como `observatorio:reportes`, que ya existe con `{id, modalidad, riesgo, origen, fecha}` y sin datos personales) y lo pone en una cola de revisión.
3. Un proceso por lotes aplica los controles (4.2) y, si pasa, genera la página y la publica.
4. Vera le devuelve a la persona el link de su alerta, con los botones de compartir.
5. Cuando otra persona consulta algo ya reportado, Vera responde "ya fue reportado N veces: [link]".

## 5. Arquitectura y seguridad

### 5.1 Recomendación técnica
- **Hecho (restricciones):** Vercel tiene el límite de 12 funciones completo; el Observatorio ya funciona con n8n que escribe un JSON y dispara un deploy; el plan gratis de Vercel ya dio aviso de consumo (75% el 18/10) y se evita el deploy por cambios de `scripts/` o `redes/`.
- **Propuesta:** **sitio estático generado** (como las guías y el Observatorio), con la cola y el estado en el Redis y n8n que ya existen. Publicación por lotes 1 o 2 veces por día, que coincide con la demora de moderación y no multiplica los deploys. No hace falta un backend nuevo en vivo ni una cuenta de usuario.
- **Alternativa si el volumen crece:** una zona aparte con Cloudflare Pages y una base de datos propia, para no pasar el límite de funciones de Vercel. Más superficie de ataque y más costo de mantenimiento. *Supuesto.*

### 5.2 Medidas de seguridad
| Amenaza | Medida |
|---|---|
| Inyección de código (XSS) | Contenido solo como texto escapado y páginas estáticas con política de seguridad de contenido (CSP) estricta, como el resto del sitio; sin HTML de usuario |
| Links maliciosos en alertas | Dominios mostrados como texto, sin enlace; advertencia "no abrir"; sin vista previa |
| Falsos reportes y envenenamiento | Dos señales objetivas independientes, mínimo de reportes distintos, límite por número (hash con sal), puntaje de reputación del que reporta |
| Datos personales | Depuración automática, consentimiento, retención limitada, baja a pedido, revisión de muestras |
| Spam y abuso | Límites por número y por IP, sin comentarios libres en la primera etapa |
| Ataques de disponibilidad | Páginas estáticas detrás de la red de Vercel; el reporte entra por WhatsApp |
| Secretos | Credenciales de n8n, no en archivos (regla de seguridad ya vigente); auditoría de cambios |
| Suscripciones | Doble confirmación, baja en un clic, SPF/DKIM/DMARC del dominio |
| Falso positivo publicado | Retiro inmediato, registro del caso, ajuste de reglas y aviso de rectificación |

### 5.3 Lo que no hace falta (y suma riesgo)
Registro de usuarios con contraseña, comentarios abiertos y mensajes entre usuarios. Sin esto, la superficie de ataque es mucho menor.

## 6. Costos y esfuerzo (supuestos, sin medir)
- **Dinero:** casi cero en infraestructura (estático, Redis y n8n existentes). Costos: un proveedor de mail por API (hay planes gratuitos), tokens extra de IA por la depuración y el abogado.
- **Tiempo:** fase 0, 1 a 2 semanas de trabajo de agentes; fase 1, 2 a 3 semanas más. *Supuesto, no estimado con detalle.*
- **Dependencias:** constituir la sociedad (SAS) antes de publicar contenido en nombre de la empresa; revisión legal de privacidad (ya pendiente); verificar la política de Meta sobre IA en WhatsApp (tema pendiente de la asesoría del 01/12); proveedor de mail.

## 7. Plan por fases con criterios para seguir

| Fase | Qué | Criterio para pasar a la siguiente |
|---|---|---|
| **0 (ahora, solo lectura)** | Página de alertas armada con el Observatorio y los casos 🔴 verificados de Vera y fuentes oficiales; botones para compartir; canal de WhatsApp para suscribirse; página de transparencia y de pedido de retiro | 4 semanas con visitas medibles y al menos 20 clics a `/vera?o=foro` |
| **1** | "Reportar con Vera" con consentimiento, depuración y revisión humana de todo | 20 reportes consentidos y 0 falsos positivos publicados en 60 días |
| **2** | Consulta de CBU y teléfonos como contador; resumen semanal por mail; alertas de marca para entidades | Una entidad que pague o pilote el módulo |
| **3 (opcional)** | Comentarios moderados y "me pasó lo mismo" | Volumen que lo justifique y capacidad de moderar |

**Criterios de corte:** si tras la fase 1 no hay 20 reportes consentidos en 60 días, no se avanza. Cualquier falso positivo confirmado sobre un comercio legítimo frena la publicación automática hasta revisar las reglas.

## 8. Qué necesito de Germán
1. ¿Te sirve el enfoque por fases, con la fase 0 de solo lectura y sin foro abierto al principio?
2. ¿Aprobás empezar la fase 0 con el Observatorio y los casos verificados?
3. Una consulta con un abogado sobre publicación de alertas, responsabilidad como editor y Ley 25.326. Puede ir junto con la consulta del contador por la SAS.

## Fuentes (consultadas el 03/12/2026)
- Responsabilidad de intermediarios (Rodríguez, María Belén c/ Google Inc.): https://www.eldial.com/nuevo/nuevo_diseno/v2/fallo4.asp?id=36481&base=14 ; https://pagbam.com/articulos/la-corte-suprema-ratifica-prohibicion-de-monitoreo-de-contenido-en-internet/
- Ley 25.326 y autoridad de aplicación: https://servicios.infoleg.gob.ar/infolegInternet/anexos/60000-64999/64790/texact.htm ; https://www.argentina.gob.ar/aaip/datospersonales
- Modelo de reportes y puntaje por señales (ScamAdviser): https://www.scamadviser.com/es/articles/explicacion-del-algoritmo-de-scamadviser
- Whoscall / Gogolook: ver `scripts/estrategia/asesoria-2026-12-01-mejora-y-expansion.md`.
- Estado de Vera, embudo y redes: `scripts/estrategia/embudo-prueba-gratuita-2026-12-02.md`, `scripts/vera/informe-2026-12-02.md`.
- Caso Asteroid y modelo B2B: `scripts/estrategia/caso-asteroid-hablalo-2026-12-02.md`.
