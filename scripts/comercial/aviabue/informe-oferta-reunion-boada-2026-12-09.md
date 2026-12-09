# Aviabue: oferta, capacidad, seguridad y guía para la charla con Nicolás Boada (09/12/2026)

> **ACTUALIZACIÓN 09/12 (decisión de Germán): NO se da piloto gratis.** Si hay prueba, se cobra como mínimo el 50% (etapa de implementación de 30 días a mitad del valor del tramo, sin permanencia); si el cliente no la pide, se cobra el convenio a valor normal. Hay dos propuestas listas para Aviabue: `propuesta/Propuesta-Vera-para-AVIABUE-A-con-etapa-al-50-2026-12-09.pdf` y `propuesta/Propuesta-Vera-para-AVIABUE-B-convenio-valor-normal-2026-12-09.pdf`. Donde este informe habla de "piloto sin costo", rige esta decisión.

Para: Germán. Reunión: mañana 10/12 (el horario propuesto en el mail a Aviabue era las 11:00; **confirmalo**).
Convención: **Hecho** (con fuente) · **Supuesto** (mío, a validar) · **No medido**. Nada de esto se envió a Aviabue. Los montos son **propuestas para que decidas vos**.
Complementa y reemplaza los montos de `capacidad-y-oferta-aviabue-2026-12-07.md` (misma lógica, ahora con los 5 tramos que pediste). Contexto de Aviabue y de Nicolás: `osint-aviabue-2026-12-07.md`.

## 0. Lo esencial en 10 líneas
1. **Qué vendemos:** un beneficio para socios. Aviabue paga un contrato por cupos; los socios usan Vera (WhatsApp, web, extensión) sin pagar y sin registrarse.
2. **Precios (por mes, cupos = personas habilitadas):** 50 → $200.000 · 100 → $350.000 · 150 → $495.000 · 200 → $620.000 · 250 → $750.000. Pago anual adelantado: 12% menos.
3. **Arranque sin riesgo para ellos:** piloto de 30 días, hasta 100 personas, sin costo. Requiere construir el "código de entidad" (hoy la prueba es de 5 casos por persona).
4. **Capacidad:** el volumen de 250 personas (unas 250 consultas por mes) es muy bajo para lo que soporta la infraestructura. Lo que **no está medido** es el tiempo de respuesta con muchos usuarios a la vez.
5. **Disponibilidad:** hoy solo podemos ofrecer **objetivos sin penalidad** (99% mensual) durante 90 días. SLA con créditos recién después de medir.
6. **Datos:** la política pública dice que se conservan **máximo 30 días**, viajan por HTTPS y a la asociación solo se le entregan **datos agregados y anónimos**. Hay 3 puntos que conviene corregir antes de prometer nada más (sección 5).
7. **Confidencialidad:** Aviabue no recibe ni entrega listas de socios; el acceso se hace con un código. Se propone un acuerdo de confidencialidad mutuo y de tratamiento de datos.
8. **Ojo contractual:** quien factura es una persona humana (Aguilar Norberto German, CUIT 20-37474372-5). Verificá con tu contador que un contrato de $350.000 a $750.000 por mes entra en tu categoría fiscal y qué factura corresponde a una asociación.
9. **Qué NO prometer:** detectar todas las estafas, SLA con créditos, integración con sus sistemas, exclusividad, ni resultados (menos fraude o más socios).
10. **Objetivo de la charla de 20 minutos:** salir con una segunda reunión o con el OK a un piloto, no cerrar precio.

## 1. Qué le podemos ofrecer
| # | Servicio | Qué es | Estado hoy | Esfuerzo tuyo |
|---|---|---|---|---|
| 1 | **Vera para socios** (núcleo) | Link y QR propios `/vera?o=aviabue`. Los socios consultan links, mensajes, CBU/CVU, capturas, mails, teléfonos, audios y archivos; reciben semáforo y qué hacer | **Existe.** Falta: código de entidad (extiende la prueba a 30 días), origen propio y informe agregado (hoy sería manual) | Medio, una sola vez |
| 2 | **Informe mensual de amenazas del rubro viajes** | Qué modalidades circulan (reservas falsas, comprobantes, sitios clonados), con ejemplos reales y fuente | Parcial: el Observatorio existe; segmentar por turismo es manual | 2 a 4 h por mes |
| 3 | **Alerta rápida a socios** | Aviso cuando aparece una campaña contra agencias, que Aviabue reenvía a sus socios | Se puede dar ya, sin plantillas pagas (canal propio de difusión) | Bajo |
| 4 | **Taller de concientización** (60 a 90 min, virtual o en su sede) | "Estafas en turismo y cómo verificar", con Vera en vivo | Se puede dar ya | Alto por taller |
| 5 | **Revisión de seguridad de "Mi Aviabue"** | Auditoría básica del portal de socios (cuentas corrientes, datos) con recomendaciones | Por servicios profesionales (`/servicios`), alcance y contrato aparte | Alto |

Recomendación: **ofrecer el 1 + el 2 (informe) como paquete**, el 3 y el 4 como valor agregado, y dejar el 5 para una segunda conversación (otra puerta de entrada, otro comprador técnico).

**Qué es Vera (hecho):** agente de IA antiestafas por WhatsApp (+54 9 11 7059-8505, API oficial de Meta, un solo número), web `cybermobile.com.ar/agente` (sin registrarse) y extensión de Chrome (solo computadora). Combina VirusTotal, el resolvedor de ciberseguridad de Cloudflare y PhishStats para los links. Es una **ayuda para decidir**, no una garantía.

## 2. Precios por cantidad de usuarios (propuesta)
Cupo = persona habilitada con acceso. Un solo contrato con la asociación; el socio no paga. Contrato mínimo de 3 meses; ajuste trimestral por inflación (índice a definir). Referencia de mercado propio: el plan individual cuesta $5.000 por persona por mes y Empresas $60.000 hasta 10 personas ($6.000 por persona).

| Cupos | Por persona/mes | **Mensual** | Anual adelantado (12% menos) | Aprox. US$/mes (1 US$ ≈ $1.700, supuesto) | Ahorro vs. precio individual |
|---|---|---|---|---|---|
| 50 | $4.000 | **$200.000** | $2.112.000 | 118 | 20% |
| 100 | $3.500 | **$350.000** | $3.696.000 | 206 | 30% |
| 150 | $3.300 | **$495.000** | $5.227.200 | 291 | 34% |
| 200 | $3.100 | **$620.000** | $6.547.200 | 365 | 38% |
| 250 | $3.000 | **$750.000** | $7.920.000 | 441 | 40% |
| Más de 250 | a medida (referencia: 300 cupos = $900.000 y 600 = $1.500.000) | | | | |

- **Piloto de 30 días: hasta 100 personas, $0** (sin compromiso de continuidad; informe a los 25 días).
- **Taller:** $250.000 por taller de 90 minutos (supuesto de mercado, validar); uno incluido en el primer trimestre de cualquier contrato desde 100 cupos.
- **Revisión de seguridad de "Mi Aviabue":** se cotiza aparte tras una reunión técnica.
- **Alternativa C (beneficio sin costo para la asociación):** el socio paga una tarifa preferencial de $3.500 por persona por débito de Mercado Pago. Menos ingreso seguro, más alcance; **no cuenta como contrato de entidad** para la meta.
- **Cómo cuentan para la meta de 100 clientes:** 1 contrato de Aviabue = **1 cliente pago de entidad** (decisión del 01/12). Si contaran asientos, 250 cupos = 250.

**Costo variable para nosotros (supuesto provisorio: 25% de los cupos activos, 4 consultas por persona activa por mes, US$0,01 por consulta en IA, 2 mensajes por consulta):**
| Cupos | Consultas/mes | Costo IA aprox. (US$) | Meta (mensajes de WhatsApp) |
|---|---|---|---|
| 50 | 50 | 0,5 | 100 mensajes, dentro de las 1.000 respuestas gratis por mes (**no verificado** en Meta; comparte el cupo con todo el número) |
| 100 | 100 | 1 | 200 |
| 150 | 150 | 1,5 | 300 |
| 200 | 200 | 2 | 400 |
| 250 | 250 | 2,5 | 500 |

Lectura: el costo variable es insignificante frente al precio. **Costo fijo y de tu tiempo: no medido** (Vercel, Railway, Zoho, dominio, tus horas). Tu tiempo estimado: unas 6 horas por piloto y 4 a 8 horas por mes en convenio (supuesto del 07/12).

## 3. Capacidad
| Tema | Dato | Estado |
|---|---|---|
| Canal | WhatsApp con **un solo número** (Evolution API sobre la API oficial de Meta); web y extensión como segundo y tercer canal | Hecho |
| Volumen de 250 cupos | ~62 personas activas, ~250 consultas por mes ≈ 8 por día | Supuesto (activación 25%) |
| Capacidad técnica | Estimo unas 600 personas activas por mes sin cambiar nada | **Supuesto, no medido** |
| Posibles cuellos de botella | Cuota de la API de VirusTotal (no verificada), velocidad de respuesta de la IA, límites del plan gratis de Vercel (aviso del 18/10: 75% de consumo) | No medido |
| Picos | Si Aviabue avisa a todos los socios a la vez, habrá una ráfaga de consultas en pocos minutos | **Sin prueba de carga** |
| Equipo | Una sola persona (vos) más agentes de IA; no hay segundo humano que cubra una ausencia | Hecho; es un riesgo comercial real |
| Entregables que hoy son manuales | Informe agregado por entidad; código de entidad no existe | A construir antes de arrancar |

**Antes de firmar algo mayor al piloto:** prueba de carga (50 a 100 consultas concurrentes), medir tiempos de respuesta (p50/p95), confirmar planes pagos de Vercel y Railway y verificar la tarifa real de Meta.

## 4. Disponibilidad y SLA
**Lo que sabemos (hecho):**
- Hay un monitor (`.github/workflows/monitor.yml`) que revisa sitio, /agente, API del agente, Observatorio, n8n, Evolution y el estado de WhatsApp, con 3 intentos antes de avisar.
- **No hay ningún incidente registrado por el monitor** (0 issues con la etiqueta "monitor" desde que existe). Es una buena señal, **pero no es una medición de disponibilidad**: los horarios de GitHub se atrasan (en los últimos 100 registros el monitor corrió unas 3 veces por día, no cada 30 minutos) y no calcula porcentajes.
- Control propio de n8n: 28 de 28 ejecuciones horarias exitosas entre el 07/12 10:00 y el 08/12 10:17 (UTC). Es un día, no un mes.
- **Dependencias externas que no controlamos:** Meta/WhatsApp, Google (IA), VirusTotal, Cloudflare, Vercel, Railway, Mercado Pago, Zoho.
- Mails automáticos de n8n **caídos desde el 09/11** (Railway bloquea SMTP): los informes automáticos por mail hoy no saldrían solos.

**Qué podés prometer (etapa 1, 90 días, sin penalidad):**
| Concepto | Objetivo |
|---|---|
| Disponibilidad mensual de Vera (web y WhatsApp) | 99% (unas 7 horas de caída por mes) |
| Tiempo de respuesta | 90% de las consultas en menos de 60 segundos (medir antes de comprometer) |
| Soporte | Lunes a viernes de 9 a 18, respuesta en 1 día hábil por info@cybermobile.com.ar |
| Incidente crítico (Vera caída) | Reconocimiento en 4 horas hábiles; solución o alternativa (usar la web) en 1 día hábil |
| Informes | Semanal durante el piloto; mensual en convenio, dentro de los 5 días hábiles del cierre |
| Mantenimiento | Aviso previo de 48 horas, fuera de horario comercial |

**Etapa 2 (desde el día 91, solo con prerrequisitos cumplidos):** créditos sobre la cuota: 99,0% o más, sin crédito; de 97,0% a menos de 99,0%, 10%; menos de 97,0%, 25%. Tope 25%. Exclusiones: fallas de terceros (Meta, Google, VirusTotal, Cloudflare, Vercel, Railway), fuerza mayor, mantenimiento avisado, mal uso o volumen fuera del tramo, y bloqueos de Meta al canal.

## 5. Seguridad de los datos
**Lo que dice hoy nuestra política pública (`privacidad.html`, actualizada el 15/11/2026) y se puede afirmar:**
- No pedimos ni recopilamos contraseñas, claves bancarias ni códigos de verificación.
- Los datos técnicos y de análisis se conservan **como máximo 30 días**; después se eliminan o se anonimizan.
- Toda comunicación con nuestros servidores viaja cifrada (HTTPS). Los registros técnicos no incluyen el dato que verificaste.
- En la web, lo que se pega o sube se envía cifrado y **no se guarda** una vez entregado el resultado. Si se vincula WhatsApp, se guarda el número asociado al navegador.
- No se comercializan ni ceden datos a terceros con fines publicitarios. Para analizar un dato se consulta servicios de seguridad (reputación de sitios, antivirus) y solo se envía lo necesario.
- El Observatorio usa información agregada y anónima (modalidad y canal), nunca el contenido de consultas.
- Derechos de acceso, rectificación y supresión (Ley 25.326) por info@cybermobile.com.ar. Responsable: Aguilar Norberto German (Cyber Mobile).

**Medidas técnicas verificadas en el repositorio:** control de seguridad automático en cada cambio (`seguridad.yml`), cabeceras CSP en todas las páginas, límite de intentos en el login y en las estadísticas, claves fuera del repositorio, API de la extensión cerrada a su origen, plan de hardening y migración poscuántica en curso (`scripts/seguridad/`).

**Lo que hay que resolver o aclarar ANTES de prometer más (no lo digas como cerrado hoy):**
1. **Claves de n8n expuestas en el historial de ejecuciones y sin rotar** (fila `2026-12-04-claves-n8n-expuestas`, guía en `scripts/seguridad/guia-rotacion-claves-2026-12-05.md`). Hasta rotarlas, no afirmar "seguridad completa".
2. **Contenido de los mensajes en el historial de n8n:** el historial de ejecuciones guarda datos de ejecución (ahí se vieron las claves), así que probablemente también guarda el texto que la persona envió. La política dice que los registros técnicos no incluyen el dato verificado: **hay que verificarlo y, si hace falta, apagar el guardado de datos de ejecución exitosa o programar el borrado a 30 días** (tarea para `vera-n8n`). Hasta entonces, decir "conservación máxima de 30 días" solo si el borrado está activo.
3. **Token de administración del panel:** el arreglo (token de sesión) está en la rama sin publicar, esperando que confirmes ADMIN_USER y ADMIN_PASSWORD en Vercel (fila `2026-12-04-token-admin`).
4. **Servicios de la infraestructura en Railway:** pendiente cerrar el acceso público a las bases (según el incidente del 21/10 y `scripts/memoria/08-seguridad.md`); y medir los certificados de n8n y Evolution (informe PQC del 07/12).
5. **Texto de privacidad:** menciona "consultas gratis" y "3 consultas gratis" en la extensión, mientras los Términos dicen 5 casos. Alinear antes de enviar el link a Aviabue (ellos van a leer la política).
6. **Registro de la base ante la AAIP (Ley 25.326):** no sé si está inscripta. Preguntale al abogado en la revisión del 09/12.

**Qué se le puede entregar a Aviabue sobre datos (compromiso propuesto):**
- Solo **informes agregados y anónimos**: totales por modalidad, semáforo y semana; **ningún grupo de menos de 5 consultas**; nunca el contenido ni quién consultó.
- **No recibimos lista de socios ni datos personales de Aviabue.** El acceso se activa con un código o link propio; así Aviabue no es titular ni encargada de datos personales de sus socios.
- **Aviso de incidente** que afecte datos: dentro de las 72 horas desde que se detecta (propuesta; validar con el abogado).
- **Borrado:** a pedido de la persona o de Aviabue al terminar el contrato, y automático a los 30 días.

## 6. Confidencialidad
| Tema | Propuesta |
|---|---|
| Acuerdo | Acuerdo de confidencialidad **mutuo** (NDA) de 2 años, firmado antes de compartir información no pública (listas, cifras de socios, informes) |
| Tratamiento de datos | Acuerdo breve de tratamiento (una página) con las reglas de la sección 5. **Pendiente: revisión legal del 09/12** (no existe aún) |
| Información de Aviabue | Cantidad y composición de socios, cuotas, comisiones y reuniones: no se publica ni se usa en redes ni en el Observatorio |
| Casos de socios | Nunca se identifica a una agencia ni a una persona en informes, redes ni prensa; los casos reales se publican anonimizados y con fuente pública |
| Marca | Aviabue autoriza por escrito si se la menciona como cliente o convenio; sin eso, no se nombra |
| Quién accede | Solo Germán (administración). Subencargados que ven el contenido para procesarlo: Meta (WhatsApp), Google (IA), VirusTotal y Cloudflare (solo el dato a verificar), Vercel y Railway (infraestructura). Se informan en el acuerdo |
| Panel de administración | Contraseña, límite de intentos y (en la rama sin publicar) token de sesión de 12 horas |

## 7. Qué decir y qué NO decir
| Decir | No decir |
|---|---|
| "Es un beneficio para tus 619 socios, sin trabajo de gestión para Aviabue" | "Vera detecta todas las estafas" |
| "Piloto de 30 días, hasta 100 personas, y medimos juntos" | "Garantizamos 99,9% de disponibilidad" o créditos económicos |
| "Los datos que te damos son agregados y anónimos" | "No guardamos nada" (hasta verificar lo del historial de n8n) |
| "Trabajamos con VirusTotal, Cloudflare y PhishStats más IA" | Nombres de clientes u otras entidades con las que hablamos |
| "Después del piloto armamos el convenio con el tramo que corresponda" | Precios cerrados antes de conocer el uso real; "gratis" como beneficio permanente |

Regla del dueño: en piezas públicas nunca "gratis" ni precios; en una conversación comercial B2B los montos se hablan, pero **primero el beneficio y después el precio**.

## 8. Datos para entablar la charla con Nicolás
**Quién es (hecho, fuentes públicas del 07/12):** Nicolás Boada, responsable del área de **Socios y Comercial** de Aviabue; integra el equipo de comunicación. Su objetivo: que ser socio "valga la pena" (campaña "Asociate y beneficiate"). No es técnico ni decide solo: es la **puerta de entrada** y quien lo vende hacia adentro. **Lo que respondió Aviabue:** según el analista, el 04/12 a las 14:13 el responsable comercial pidió un llamado (no preguntó nada más). Tu respuesta con tres horarios (9/12 16:00, 10/12 11:00, 11/12 10:30) figuraba en la Bandeja de salida de Zoho sin evidencia de envío: **confirmá con él el día y la hora**.

**Qué es Aviabue (hecho):** Asociación de Agencias de Viajes y Turismo de Buenos Aires, gremial empresaria sin fines de lucro, fundada en 1981 (45 años), regional de FAEVYT, **619 socios** en CABA, sede en Viamonte 723, 7.º piso. Presidente: Adrián Manzotti. Director ejecutivo: Eduardo M. Ferrer.

**Su momento:** nueva imagen (20/10/2026), campaña "Asociate y beneficiate", portal "Mi Aviabue" (cuentas corrientes, datos, capacitación, reserva de salones), comisión de mayoristas en armado (fines de noviembre), taller de IA para socios y charla "Ciberseguridad en Agencias de Viaje". Ya emitieron comunicados por estafas de agencias. **Conclusión:** buscan beneficios nuevos y ya les importa el tema.

**Lo que NO sabemos de ellos y tenés que preguntar:**
1. ¿Cuántos socios activos usan WhatsApp con pasajeros y cuántos empleados tiene cada agencia (usamos 3 como supuesto)?
2. ¿Qué fraudes les llegan hoy a las agencias (falsos comprobantes de pago, reservas, suplantación de mayoristas, sitios clonados)? ¿Tienen casos recientes que puedan contar sin nombrar?
3. ¿Ya tienen proveedor de ciberseguridad o capacitación (INCATUR, Pablo Masjoan)? ¿Cómo se complementa?
4. ¿Quién decide una compra de este tipo (comisión directiva, presidente, director ejecutivo) y cada cuánto se reúnen?
5. ¿Presupuesto o forma de cobro (cuota extra, convenio sin costo con tarifa al socio, rubro "beneficios")?
6. ¿Cómo comunican a los socios (mail, WhatsApp, Mi Aviabue, redes) y en qué plazos?
7. ¿Qué datos necesitan para informar a su comisión (cantidad de consultas, modalidades)?

**Guion de 20 minutos:**
1. (2 min) Agradecer y situarlos: Cyber Mobile, Vera, quién sos. Una frase: "te enterás primero, en tu teléfono".
2. (5 min) **Preguntarles** (preguntas 1, 2 y 6). Escuchar antes de ofrecer.
3. (4 min) **Demostración en vivo**: mandar a Vera un mensaje típico de turismo (comprobante falso o link de reserva) y mostrar el semáforo. Usar un caso con datos tapados, no uno real de un socio.
4. (4 min) **Propuesta:** beneficio para 619 socios, piloto de 30 días hasta 100 personas, informe a los 25 días, después convenio por tramo (mencionar el rango de precios solo si preguntan: de $200.000 a $750.000 por mes según cupos).
5. (3 min) Seguridad y datos en dos frases: agregados y anónimos, no necesitamos lista de socios. Ofrecer el acuerdo de confidencialidad.
6. (2 min) **Cerrar con un paso concreto:** a quién le presenta el piloto, fecha de la próxima conversación (propuesta: dentro de 7 días) y qué te manda él (cantidad de socios activos y canal de comunicación).

**Objeciones probables:**
- *"Ya tenemos charlas de ciberseguridad."* → Las charlas educan una vez; Vera está disponible cada vez que llega un mensaje dudoso.
- *"¿Y si Vera se equivoca?"* → Es una ayuda para decidir, no una garantía; por eso no reemplaza el criterio ni la verificación con la entidad real. Por eso empezamos con piloto.
- *"¿Quién respalda el servicio?"* → Cyber Mobile es chica; por eso proponemos 30 días de piloto, soporte con respuesta en 1 día hábil y objetivos de servicio por escrito, sin letra chica. (No ocultes el tamaño del equipo.)
- *"No tenemos presupuesto."* → Opción C: beneficio sin costo para la asociación, con tarifa preferencial al socio.
- *"¿Dónde están los datos?"* → Infraestructura en la nube de terceros (Vercel, Railway) y procesamiento con servicios de Meta y Google; política pública en `cybermobile.com.ar/privacidad.html`.

**Ofrecer, no pedir:** que ellos comuniquen el link a los socios en el canal que ya usan; vos preparás el texto y un QR.

## 9. Qué tenés que decidir o hacer antes de mañana
1. **Confirmar con Aviabue el horario de la reunión** y verificar en Zoho que el mail del 05/12 haya salido (Bandeja de salida vs. Enviado).
2. **Validar los precios** de la sección 2 (o ajustalos) y si ofrecemos el piloto sin costo en la primera charla o solo después de escucharlos.
3. **Contrato de asociación (A/B) o beneficio al socio (C).** Recomiendo A o B para acercarnos a la meta.
4. **Contador:** categoría fiscal y tipo de factura para un contrato con una asociación.
5. **Abogado (revisión del 09/12):** acuerdo de confidencialidad, acuerdo de tratamiento de datos y registro de la base ante la AAIP.
6. **Construir antes del piloto** (`vera-n8n`, con tu aprobación): código de entidad, origen `aviabue`, informe agregado, borrado a 30 días del historial de n8n y arreglo de los mails de n8n.
7. **Seguridad:** rotar las claves de n8n (guía lista) y confirmar ADMIN_USER y ADMIN_PASSWORD en Vercel para publicar el arreglo del token.
8. **Corregir el texto de privacidad** ("3 consultas gratis") antes de mandarles el link.

## Fuentes y archivos del repositorio
- Política de privacidad y Términos: `privacidad.html`, `terminos.html` (15/11/2026).
- Planes y precios: CLAUDE.md; costos y piloto: `scripts/comercial/piloto-b2b/criterios-y-costos.md`.
- Aviabue y Nicolás Boada: `scripts/comercial/aviabue/osint-aviabue-2026-12-07.md` (fuentes: aviabue.org.ar, Mensajero Turístico 21/10/2026, El Enviador, Report News 01/12/2026, LinkedIn público).
- Monitor y n8n: `.github/workflows/monitor.yml`, `scripts/monitor/chequear.py` (consulta del 09/12).
- Seguridad: `scripts/seguridad/` (informes PQC y hardening del 04 y 07/12; guía de rotación del 05/12).
- Informe del analista y respuesta de Aviabue: `scripts/analista/informe-2026-12-07.md`.
