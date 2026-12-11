# Simulacro antiestafa: metodología y oferta completa (documento interno)

Versión 2 · 11/12/2026 · Responsable: Mg. Germán Aguilar

Este documento define cómo hacemos el servicio, basado en cómo lo hacen las plataformas líderes (KnowBe4, Proofpoint, Hoxhunt, Microsoft, Cofense) adaptado a una PyME/entidad argentina. Reemplaza la versión 1.

---

## 0. La idea en una frase

Medimos y entrenamos la reacción de un equipo ante estafas reales, con ejercicios controlados, **personalizados para que parezcan de verdad**, repetidos en el tiempo y con refuerzo educativo inmediato. No es una campaña de ataque: es entrenamiento, con autorización y sin capturar datos sensibles.

## 1. Por qué la personalización es el corazón (y qué dice la industria)

Tenías razón: **un mensaje genérico con datos random se detecta y no mide nada.** La efectividad de un simulacro depende de cuánto se parece a lo que la persona recibe de verdad. La industria define la dificultad justamente por el grado de personalización:

| Nivel (Hoxhunt/Proofpoint) | Qué tan personalizado | Ejemplo |
|---|---|---|
| Fácil | Genérico, señales obvias | Remitente desconocido, saludo genérico, urgencia exagerada |
| Intermedio | Remitente creíble, pedido cotidiano | Un "reset de contraseña" del sistema que usan |
| Difícil | Encaja con el trabajo de la persona | A finanzas, una "factura de proveedor" con el rubro correcto |
| Experto | Datos reales de la persona o la empresa | Nombre del jefe real, un proveedor real, un trámite que de verdad hacen |

**Cómo personalizamos nosotros, de menor a mayor:**
1. **Por organización:** nombre real de la empresa y del dominio, estética creíble.
2. **Por área:** finanzas recibe facturas y cambios de CBU; RRHH, temas de personal; ventas, pedidos de clientes; dirección, documentos para firmar.
3. **Por rol y contexto real del negocio (spear-phishing simulado):** usamos lo que es **público** del negocio (proveedores que menciona su web, trámites que hace, herramientas que usa) y, con autorización expresa, el nombre del CEO o de un referente.

Esto es lo que separa un simulacro serio de un mail trucho obvio, y es el principal argumento de venta de los planes Medio y Premium.

## 2. Reglas éticas y legales (no negociables)

Son las mismas que usan las plataformas serias, y nos protegen legalmente (Ley 25.326 de datos personales).

- **Siempre con autorización escrita de la dirección.** Acta marco firmada, con alcance, canales y fechas, y un contacto para frenar el ejercicio en cualquier momento.
- **La página del enlace NUNCA guarda lo que la persona escribe.** Solo registra la acción (clic, reporte). Guardar una contraseña real convertiría un entrenamiento en un problema de seguridad. Esto es regla dura en toda la industria.
- **Temas prohibidos** (causan daño y destruyen la confianza; está documentado que generan rechazo): bonos o aumentos falsos, despidos o reestructuraciones, emergencias de salud, tragedias reales.
- **Impersonar a una persona real** (el CEO, un compañero) requiere el consentimiento de esa persona.
- **Sin ranking de "peores empleados", sin escarmiento, sin sanción.** El que cae recibe una micro-lección en el acto, no un reto. Esto no es negociable: si la gente se siente humillada deja de reportar y el programa se cae.
- **Datos individuales borrados** a los 30 días del informe. El informe se presenta por área, nunca con nombres.

### Decisión pendiente de Germán: ¿hasta dónde imitamos marcas reales?

Hay una tensión real y la tenés que decidir vos:
- **La industria global (Hoxhunt) recomienda NO imitar organismos de gobierno** (tipo una agencia de impuestos) porque asusta.
- **El mercado argentino sí lo hace:** el competidor Raven Force publicita imitar a ARCA (ex AFIP), Mercado Libre, Microsoft y "tu propio CEO", porque son las estafas reales de acá.

**Mi recomendación (postura intermedia y defendible):** reproducimos la **técnica y el estilo** de esas estafas (un aviso tipo ARCA, un "tu paquete está retenido" tipo correo) pero **con dominios look-alike propios que registramos nosotros** (ej. `arca-tramites-ar.com`), nunca el dominio ni el logo exacto del organismo, y el escenario con nombre de un organismo lo usamos **solo si el cliente lo pide por escrito**. Así entrenamos contra la amenaza real sin suplantar de verdad a nadie. Decime si vas con esto o preferís la línea más conservadora (solo remitentes 100% inventados).

## 3. ¿Es solo una web? No. Qué infraestructura necesita

Hay que separar DOS webs, que hoy se confunden:

- **La web comercial** (`cybermobile.com.ar/simulacro`): la que ya armamos, donde el cliente conoce el servicio y pide una reunión. Es propaganda.
- **La "web del simulacro"**: las páginas y herramientas que hacen funcionar el ejercicio. No es una sola página; es una mini-plataforma:

| Componente | Para qué | Estado / costo |
|---|---|---|
| Página comercial /simulacro | Vender el servicio | Hecha, sin costo |
| Dominios look-alike propios | Enviar los mensajes de prueba de forma creíble | **Falta. Costo bajo por dominio. Necesita tu OK** |
| Landing "Esto fue un simulacro" (una por escenario) | Lo que ve quien hace clic, con las señales | Se arma (como la demo), sin costo |
| Registro de clics por enlace único | Saber quién hizo clic sin pedir datos | Se arma con n8n + Redis, sin costo |
| Envío de emails | Mandar los correos del ejercicio | SMTP propio; hoy el de Railway está caído, hay que resolverlo |
| Envío de SMS (smishing) | Pruebas por mensaje de texto | **Gateway de SMS, tiene costo por mensaje. Planes Medio/Premium** |
| Línea / softphone para llamadas (vishing) | Pruebas por llamada | **Número y herramienta, tiene costo. Plan Premium** |
| Panel de resultados | Mostrar métricas a la dirección | Se arma (como la demo), puede vivir en un artifact o en Vera |
| Vera | Canal para que el equipo reporte y consulte | Ya existe |

**Conclusión:** con lo que tenemos ya podemos hacer el plan Básico (email + landing + tracking) casi sin costo. SMS y llamadas (Medio/Premium) sí tienen un costo que hay que cotizar y aprobar.

## 4. Tipos de prueba (vectores)

La estafa ya no es solo mail. La industria prueba varios canales; nosotros los ofrecemos según el plan:

1. **Email (phishing):** el clásico. Falla = clic o responder. Base de todo.
2. **SMS (smishing):** "tu paquete está retenido", "alerta de tu banco". Abren el 98% de los SMS y la pantalla del celu esconde el link. Muy efectivo.
3. **Código QR (quishing):** un QR en un mail o impreso que lleva a una página falsa. Prueba un hábito distinto: escanear sin mirar el destino.
4. **Llamada (vishing):** una llamada de un falso soporte, banco o "gerente". Falla = dar un dato o apretar una tecla. Fue el vector inicial del 11% de los ataques reales en 2026 (Mandiant).
5. **WhatsApp:** es el canal #1 de estafas en Argentina. Lo usamos con cuidado: desde un número de prueba identificable, no desde el de Vera, y respetando las reglas de WhatsApp. (A confirmar según políticas.)
6. **USB drop / físico (opcional, avanzado):** dejar un USB rotulado para ver si alguien lo conecta. Solo para oficinas que lo pidan.

## 5. Los tres planes

| | **Básico — Diagnóstico** | **Medio — Entrenamiento** | **Premium — Programa anual** |
|---|---|---|---|
| Para quién | PyME que nunca hizo nada | PyME/estudio que quiere entrenar en serio | Entidad o empresa mediana, con riesgo y presupuesto |
| Canales | Email | Email + SMS y/o QR | Email + SMS + QR + llamada (vishing) |
| Personalización | Por área | Por rol y contexto del negocio | Spear-phishing simulado (con consentimiento) |
| Escenarios | 1 | 2–3 escalonados | 4+ en el año, dificultad adaptativa |
| Duración | 3 semanas | 4–6 semanas | 12 meses |
| Refuerzo | Taller 60 min | Taller + micro-lección al caer | Micro-capacitaciones + talleres trimestrales |
| Informe | 1 informe por área | Informe + recomendaciones | Trimestral + anual con evolución |
| Vera | 30 días | 90 días | Todo el año |
| Repetición | — | Recomendado a 6 meses | Incluida (mide la mejora) |

La lógica es de embudo: **Básico** es la puerta de entrada barata; el que ve su número real contrata **Medio**; la entidad grande va a **Premium** (contrato recurrente, mayor ticket, base para vender a municipios/mutuales).

## 6. Cómo, dónde y cuándo (operación)

- **Cómo se envía:** escalonado persona por persona, nunca todos el mismo mensaje a la vez (si no, se avisan entre ellos en minutos: el "efecto cafetera" que mata la medición).
- **Dónde llega:** a los canales habituales de trabajo (mail corporativo, SMS, y con cuidado WhatsApp), y el QR puede ir impreso en la oficina.
- **Frecuencia (lo que dice la evidencia):** una prueba suelta mide un día. Lo que cambia hábitos es **una prueba por mes** (óptimo según KnowBe4/Mantra; baja la tasa de clic de ~60-70% a menos de 10% con el tiempo). Áreas de riesgo (finanzas, dirección) pueden ser cada 2-3 semanas. Cada persona, mínimo cada 4-6 semanas para no cansarla.
- **Dificultad adaptativa (Premium):** al que reporta bien, la próxima le llega más difícil; al que cae, más fácil + refuerzo. Así sube el reporte sin frustrar.

## 7. Qué medimos (métricas estándar de la industria)

- **Tasa de clic** (click rate): cuántos siguieron el engaño.
- **Tasa de respuesta:** cuántos contestaron (puerta a la segunda etapa).
- **Tasa de carga de datos:** cuántos habrían cargado datos en la página falsa (la página NO los guarda, solo cuenta que pasó).
- **Tasa de reporte** (la que queremos que crezca): cuántos avisaron o consultaron a Vera.
- **Tiempo hasta el primer reporte.**
- **Reincidentes** (repeat offenders): quién falla varias veces; necesita refuerzo puntual.
- **"Phish-prone %"**: el porcentaje del equipo propenso a caer. Es el número que resume todo y que comparamos entre ejercicios para mostrar la mejora.

No medimos "apertura" de mails: es poco confiable e invasivo.

## 8. El informe

1. **Resumen de 1 página para la dirección:** phish-prone %, nivel de riesgo, 3 hallazgos, 3 acciones prioritarias.
2. Resultados por métrica y por área, con gráficos.
3. Comparativa con el ejercicio anterior (desde el 2º).
4. Lo que el equipo hizo bien.
5. Recomendaciones concretas (ej.: doble verificación telefónica de cambios de CBU; canal único de reporte; verificación en dos pasos en WhatsApp y mail).
6. Plan de 90 días y anexo con metodología y escenario.

## 9. Qué falta construir antes del primer cliente pago

- [ ] Dominio(s) look-alike propios para los envíos. **Costo bajo, necesita OK de Germán.**
- [ ] Landing "Esto fue un simulacro" (ya tenemos la demo como base).
- [ ] Registro de clics por enlace único en n8n + Redis (sin costo).
- [ ] Resolver el envío de email (el SMTP de Railway está caído desde el 09/11).
- [ ] Modelo de acta de autorización en PDF.
- [ ] Modelo de informe en PDF con datos de ejemplo.
- [ ] Para Medio/Premium: cotizar gateway de SMS y herramienta de llamadas.

## 10. Decisiones que necesito de Germán

1. **Marcas reales:** ¿vamos con la postura intermedia (técnica de ARCA/Mercado Libre pero con dominios propios look-alike) o la conservadora (todo inventado)?
2. **Precios de los tres planes** (propuse Básico $175.000 y "Organización" $325.000; falta fijar el Premium anual).
3. **Dominio look-alike:** ¿autorizás el gasto chico para registrar 1 o 2?
4. **Con qué plan salimos a vender primero** (mi recomendación: Básico para entrar, con el Medio como el que deja plata).
