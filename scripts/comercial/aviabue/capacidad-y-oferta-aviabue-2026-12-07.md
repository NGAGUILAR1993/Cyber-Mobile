# Capacidad de Cyber Mobile y oferta para Aviabue: servicio, montos, usuarios y SLA (07/12/2026)

Pedido de Germán: saber con qué capacidad contamos para ofrecer, qué tipo de servicio, monto, cantidad de usuarios y SLA, completo.
Convención: **Hecho** (del repo o de una fuente) · **Supuesto** (mío, a validar) · **No medido**. Los montos y SLA de abajo son **propuestas para que decida Germán**: nada de esto se prometió ni se envió.

## 0. Respuesta corta
- **Hoy podemos ofrecer con honestidad:** un **piloto de 30 días para hasta 100 personas** sin costo, y después un **convenio de beneficio para socios** con precio por tramo.
- **No podemos ofrecer hoy un SLA contractual con créditos económicos.** No hay medición de disponibilidad de 30 días, no hay prueba de carga, usamos planes gratuitos o chicos de varios proveedores y hay dependencias de terceros (Meta, Google, VirusTotal). Sí podemos ofrecer **objetivos de servicio sin penalidad** durante 90 días y un SLA con créditos recién después de medir y de endurecer la infraestructura.
- **Capacidad técnica estimada (supuesto, no medida):** hasta unas 600 personas activas por mes sin cambiar nada; más allá hay que subir planes y probar carga.
- **El límite real no es la tecnología, es el tiempo de Germán** (arranque, informes, reuniones).

## 1. Qué es Vera y qué incluye (hecho)
- **Canales:** WhatsApp (+54 9 11 7059-8505, Evolution API sobre la API oficial de Meta, **un solo número**), web `/agente` (sin registrarse), extensión de Chrome (solo computadora, API cerrada a ese origen).
- **Qué analiza:** links (VirusTotal + resolvedor de ciberseguridad de Cloudflare + PhishStats), CBU/CVU, mails, teléfonos, capturas, archivos, perfiles y audios. Devuelve semáforo (rojo/amarillo/verde) y qué hacer.
- **Observatorio de Fraude Digital:** ranking mensual de estafas con fichas por modalidad (insumo para informes a la asociación).
- **Límites declarados:** Vera es una ayuda para decidir, no una garantía; puede equivocarse.
- **Servicios profesionales (B2B, `/servicios`):** forensia digital, desarrollo web seguro, auditoría y asesoramiento en ciberseguridad, soluciones a medida. Por formulario.

## 2. Qué servicios se pueden ofrecer a Aviabue
| # | Servicio | Qué es | Estado hoy | Esfuerzo de Germán |
|---|---|---|---|---|
| 1 | **Vera para socios de Aviabue** | Link y QR propios; socios consultan por WhatsApp o web. Beneficio de membresía | Existe. Falta: código de entidad para extender la prueba, origen propio `/vera?o=aviabue`, informe agregado (hoy manual) | Medio |
| 2 | **Informe mensual de amenazas del rubro viajes** | Modalidades que circulan (falsas reservas, comprobantes, sitios clonados), con semáforo y ejemplos reales | Parcial: el Observatorio existe; segmentar por turismo es manual | Medio |
| 3 | **Alertas rápidas a socios** | Aviso cuando aparece una campaña contra agencias (canal de difusión de WhatsApp) | Idea (canal de WhatsApp de Vera). Sin plantillas pagas | Bajo |
| 4 | **Taller de concientización** (60 a 90 min, virtual o en su sede) | "Estafas en turismo y cómo verificar", con Vera en vivo | Se puede dar ya | Alto por taller |
| 5 | **Revisión de seguridad de "Mi Aviabue"** | Auditoría básica del portal de socios (cuentas corrientes, datos) y recomendaciones | Se puede ofrecer por servicios profesionales; requiere alcance y contrato aparte | Alto |

## 3. Cantidad de usuarios y capacidad
**Hechos del repo:** WhatsApp con un solo número; flujo en n8n (Railway); Vercel con límite de 12 funciones y aviso de consumo del plan gratis del 18/10 (75%); prueba por uso de 5 casos (V52); costos de Meta y de Gemini **no medidos** (se usó US$0,01 por consulta y US$0,026 por mensaje pasadas las primeras 1.000 respuestas del mes, ambos provisorios, ver `scripts/comercial/piloto-b2b/criterios-y-costos.md`).

**Dimensionamiento (supuestos):**
| Concepto | Valor |
|---|---|
| Socios Aviabue | 619 agencias (hecho: web de Aviabue) |
| Personas por agencia | 3 (supuesto) → **unas 1.850 personas potenciales** |
| Activación | 25% de los habilitados usa Vera en el mes (supuesto, el piloto lo mide) |
| Consultas por persona activa | 4 por mes (supuesto) |
| Mensajes salientes por consulta | 2 (texto y tarjeta; bajar a 1 reduce el costo) |

| Escenario | Personas habilitadas | Personas activas | Consultas/mes | Mensajes/mes | Costo variable aprox. (US$/mes, provisorio) |
|---|---|---|---|---|---|
| Piloto | 100 | 25 | 100 | 200 | ~1 |
| Convenio chico | 300 | 75 | 300 | 600 | ~3 |
| Convenio medio | 600 | 150 | 600 | 1.200 | ~6 |
| Todos los socios | 1.850 | 460 | 1.850 | 3.700 | ~18 de IA + ~70 de Meta (si no se aplica la franja gratis) = **~90** |

Lectura: **el costo variable es mínimo frente al precio** (aun en el caso más caro, unos US$90 al mes). Los costos reales a verificar son: Billing Hub de Meta, cuota de VirusTotal, plan de Vercel y de Railway.

**Capacidad técnica (supuestos, no medida):**
- WhatsApp Cloud API: el límite por número en la documentación de Meta es muy superior a nuestra demanda (verificar el dato vigente).
- El cuello de botella más probable: **cuota de VirusTotal** (API pública con límites por minuto y por día; no verificado el plan actual) y **tiempos de respuesta de Gemini**.
- **Hay que hacer antes de firmar un convenio grande:** prueba de carga con 50 a 100 consultas concurrentes, medir tiempo de respuesta (p50/p95), confirmar plan pago de Vercel y Railway, y verificar la tarifa real de Meta.

## 4. Montos (propuesta de referencia; decide Germán)
Base: plan Empresas vigente **$60.000 hasta 10 personas** y **$125.000 hasta 25 personas** (= $5.000 a $6.000 por persona). Para una asociación con 619 socios, se propone **precio por tramo con descuento por volumen** y un solo contrato con la asociación (la persona no paga):

| Tramo (personas habilitadas) | Precio mensual propuesto | Por persona | Aprox. en US$ (1 US$ ≈ $1.700, supuesto) |
|---|---|---|---|
| Piloto 30 días (hasta 100) | **$0** | – | 0 |
| Hasta 100 | $350.000 | $3.500 | ~206 |
| Hasta 300 | $900.000 | $3.000 | ~529 |
| Hasta 600 | $1.500.000 | $2.500 | ~882 |
| Más de 600 | A medida | – | – |

- **Facturación:** mensual, transferencia o débito (Mercado Pago); contrato mínimo de 3 meses; ajuste trimestral por inflación (índice a definir).
- **Opción B (modelo Háblalo):** el socio usa gratis y la asociación paga un fijo anual con un 10% a 15% de descuento sobre 12 meses.
- **Opción C (beneficio sin costo para la asociación):** Aviabue difunde y Cyber Mobile cobra una **tarifa preferencial al socio** ($3.500 por persona) por el débito de Mercado Pago. Menos ingreso seguro, más alcance. Recomiendo A o B para acercarnos al objetivo (cliente pago = contrato de entidad).
- **Taller:** $250.000 por taller de 90 minutos (supuesto de mercado, validar), incluido uno gratis en el primer trimestre del convenio.
- **Revisión de seguridad de "Mi Aviabue":** presupuesto aparte según alcance (se cotiza tras una reunión técnica).
- **Margen:** el costo variable es mínimo, así que el margen bruto es alto; el costo real es el tiempo de Germán (≈ 6 horas por piloto, ≈ 4 a 8 horas por mes en convenio).

Con 1 contrato de Aviabue de 300 personas = **1 cliente pago de entidad** (ingreso ~ $900.000/mes). Si Germán confirma que la meta de 100 clientes cuenta asientos y no contratos, equivale a 300 de 100.

## 5. SLA propuesto (completo)
**Principio:** prometer solo lo que podemos medir y cumplir. Dos etapas.

### Etapa 1: Objetivos de servicio (piloto y primeros 90 días, **sin penalidad**)
| Concepto | Objetivo |
|---|---|
| Disponibilidad mensual de Vera (web y WhatsApp) | 99% (≈ 7 horas de caída por mes) |
| Tiempo de respuesta de Vera | 90% de las consultas en menos de 60 segundos (medir antes de comprometer) |
| Soporte | Lunes a viernes de 9 a 18, respuesta en 1 día hábil por info@cybermobile.com.ar |
| Incidente crítico (Vera caída) | Reconocimiento en 4 horas hábiles; resolución o alternativa en 1 día hábil |
| Informes | Semanal durante el piloto; mensual en convenio, dentro de los 5 días hábiles del cierre |
| Mantenimiento | Aviso previo de 48 horas si se prevé corte; ventanas fuera de horario comercial |

### Etapa 2: SLA con créditos (a partir del día 91 y solo si se cumplen los pre-requisitos)
| Disponibilidad mensual | Crédito sobre la cuota del mes |
|---|---|
| 99,0% o más | Sin crédito |
| 97,0% a menos de 99,0% | 10% |
| Menos de 97,0% | 25% |
Tope de créditos: 25% de la cuota mensual. Pedido de crédito dentro de los 15 días del cierre del mes.

**Exclusiones:** fallas de terceros (Meta/WhatsApp, Google, VirusTotal, Cloudflare, Vercel, Railway, Mercado Pago, proveedores de telefonía), fuerza mayor, mantenimiento avisado, mal uso o volumen fuera del tramo, y bloqueos de Meta al canal.

### Seguridad y datos (compromisos)
- Vera recibe solo lo que cada persona envía. **A la asociación se entregan datos agregados y anónimos**, sin contenido de mensajes ni identidad; no se informa ningún grupo de menos de 5 consultas.
- Acuerdo de tratamiento de datos (Ley 25.326) firmado antes de empezar. **Pendiente: revisión legal (09/12).**
- Cifrado en tránsito (TLS), acceso al panel con contraseña y límite de intentos, y plan de hardening y migración poscuántica en curso (`scripts/seguridad/`).
- Aviso de incidente de seguridad que afecte datos: dentro de las 72 horas desde que se detecta (propuesta; validar con el abogado).
- Retención y borrado de datos: **a definir con el abogado y reflejar en la política de privacidad** (verificar lo que hoy dice la web).

### Qué NO promete el SLA
Que Vera detecte todas las estafas, cumplimiento de normas (Vera educa, no certifica), integración técnica con sistemas de Aviabue, exclusividad en el rubro, ni resultados concretos (menos fraudes o más socios).

## 6. Pre-requisitos antes de firmar un SLA con créditos
| # | Qué | Quién | Estado |
|---|---|---|---|
| 1 | 30 días de medición de disponibilidad (el monitor de caídas existe) | `vera-n8n` / `analista` | No medido |
| 2 | Prueba de carga y tiempos de respuesta | `vera-n8n` | No hecho |
| 3 | Costo real por consulta (Gemini) y por mensaje (Meta, Billing Hub) | Germán + `vera-n8n` | Pendiente (captura del Billing Hub) |
| 4 | Plan pago o equivalente en Vercel y Railway; revisar límites | Germán | Pendiente |
| 5 | Rotación de claves de n8n expuestas y token de administración | Germán + `seguridad` | Pendiente |
| 6 | Mails de n8n funcionando (hoy caídos desde el 09/11): hacen falta para los informes automáticos | `vera-n8n` | Caídos |
| 7 | Código de entidad que extienda la prueba a 30 días, origen `aviabue`, informe agregado | `vera-n8n` | A construir |
| 8 | Acuerdo de piloto y política de datos revisados por el abogado | Germán + abogado | Pendiente (09/12) |
| 9 | Plan de continuidad: qué pasa si cae Meta o el número (segundo canal: web) | `vera-n8n` | A definir |

## 7. Camino sugerido con Aviabue
1. Confirmar si respondieron al portfolio enviado el 04/12 (ver OSINT, sección 5).
2. Reunión de 20 minutos con Nicolás Boada: **beneficio para 619 socios**, piloto 30 días, 100 personas, sin costo.
3. Preparar en paralelo los pre-requisitos 7 y 8 (código de entidad y acuerdo de piloto).
4. A los 25 días: informe con datos reales y propuesta de convenio (tramo y SLA etapa 1).
5. Etapa 2 del SLA solo si se cumplen los pre-requisitos.

## 8. Qué decidir de Germán
1. ¿Mandamos oferta de piloto a Aviabue ahora (ya recibieron el portfolio el 04/12) o esperamos su respuesta?
2. ¿Valen los tramos de precio de la sección 4 o se ajustan?
3. ¿Contrato de asociación (opción A/B) o beneficio al socio (opción C)?
4. ¿Se acepta SLA solo de objetivos (etapa 1) por 90 días?
5. ¿Meta de 100 clientes: contratos o asientos?
