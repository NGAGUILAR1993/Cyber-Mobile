# Asesoría estratégica: mejorar Vera, qué crear y cómo llegar al exterior

Fecha: 01/12/2026. Autor: agente `estrategia`. Para: Germán. Meta que protege: 100 clientes pagos al 31/12/2026 y viralidad; y qué pasa después de 2026.
Convención: **[H]** hecho con fuente, **[I]** inferencia mía, **[S]** supuesto o estimación mía (a validar). Los números entre corchetes `[n]` remiten a "Fuentes".

---

## 1. Resumen ejecutivo (10 líneas)

1. **El cuello de botella es el alcance, no el producto ni el precio.** Hay 0 personas nuevas en 7 días: el embudo no se puede medir más abajo porque no entra nadie. [H/I]
2. **100 pagos por B2C directo en 30 días es casi imposible** (estimación mía: menos de 2% de probabilidad). Haría falta ~500 pruebas, o sea ~17 personas nuevas por día, contra 0 hoy. [S]
3. **La función "revisar un mensaje" se está volviendo gratis y nativa**: Google (Circle to Search, 15/10/2026), Meta (alertas en WhatsApp, 03/2026) y Bitdefender Scamio (gratis, en WhatsApp). Vera no puede vender "revisa links" a secas. [H]
4. **Hay un costo que el proyecto no tiene en cuenta**: desde el 01/10/2026 Meta cobra las respuestas libres pasadas las 1.000 por número por mes; en Argentina, US$0,026 por mensaje. CLAUDE.md dice "todo lo que manda Vera es gratis": hay que reverificarlo ya. [H según 3 fuentes secundarias; verificar en Billing Hub]
5. **Ventana B2B nueva y fechada**: el BCRA (Com. A 8471, 26/11/2026) obliga a bancos desde el 01/12/2026 y a billeteras hasta 09/2027 a tener programa antifraude, educación al usuario y canales de denuncia. Es el motivo para vender Vera a entidades. [H, fuente secundaria]
6. **Recomendación principal:** 30 días para (a) medir el embudo y el costo real por mensaje, (b) lanzar un piloto B2B2C con 30 entidades (cooperativas, mutuales, billeteras, municipios, aseguradoras, colegios profesionales) con el argumento BCRA + Observatorio, y (c) probar una sola prueba paga de adquisición. Sin expansión de pago todavía.
7. **Primer país si se expande: Chile** (72 puntos sobre 100; México primero con 78 pero con mucha más localización y empresa para explotarlo). Uruguay no se ataca: ya tiene un incumbente gratis con TV (fraude.uy), pero se localiza gratis dentro de Vera porque ya llegan consultas.
8. **La ventaja defendible no es la IA sino el dato local**: Observatorio, base de entidades reportadas (dominios, alias/CBU, teléfonos, agregados y sin datos personales) y conocimiento de marcas argentinas. Hay que convertirlo en producto (datos abiertos mensuales + verificador embebible para terceros).
9. **Criterio para matar ideas, con números y fechas**, en la sección 8. Si el piloto B2B no consigue ni una entidad en 30 contactos, el modelo B2B2C se descarta.
10. **Necesito 5 decisiones de Germán** (al final): capturas de datos, definición de "cliente pago", gasto de prueba de anuncios, permiso para el piloto B2B y verificación con Meta.

---

## 2. Diagnóstico propio

### 2.1 Qué sabemos (hecho / inferencia / supuesto)

| Dato | Tipo | Lectura |
|---|---|---|
| 0 pagos; 0 personas nuevas no staff del 25/11 al 01/12; 0 pruebas | H (n8n, informe analista 01/12) | El embudo está en cero. |
| Search Console 02-29/11: 3 clics, 484 impresiones, CTR 0,62%, posición 12,8; impresiones en baja | H | Google no es canal hoy: a posición ~13 casi no hay clics. |
| Extensión: 742 instalaciones, 93% Rumania, 0 desinstalaciones, 3 usuarios semanales | H | No es uso real. Si la tienda lo cuenta como "usuarios", la métrica engaña. |
| Observatorio sin actualizar desde 26/11 | H | Se debilita nuestro único dato propio y el material de prensa. |
| 3 consultas de la web (19-25/11) eran casos de Uruguay (UTE, OCA, SUCIVE) | H | Señal de demanda real en otro país, sin haber hecho nada. n=3, no es tendencia. |
| Reels de ARCA (26/11) y "4 de cada 10" (28/11): sin tráfico medible | H (informe analista) | Los reels no llevan a Vera, o los clics no se están viendo. |
| Planes: $5.000 / $12.000 / $15.000; empresas $60.000 y $125.000; USD 5/10 internacional | H | Precio individual ≈ US$2,8 al CCL de ~$1.800 [S: tipo de cambio de una nota de prensa [26]]. |
| Benchmark de conversión: Truecaller convierte 0,75% de sus usuarios activos a Premium (4T 2025) [12] | H | Para 100 pagos con ese ritmo harían falta ~13.300 usuarios activos. Vera no es freemium comparable, pero ordena la magnitud. |

### 2.2 Cuál es el cuello de botella real (razonamiento)

- Un embudo se diagnostica de arriba hacia abajo. **Alcance** → prueba → pago. Hoy el primer escalón tiene 0 personas nuevas en una semana, así que **la conversión y el producto no se pueden evaluar con datos propios** (n=0, salvo staff y 1 persona el 25/11 que no volvió). [I]
- Afirmar "el producto está bien" o "el precio está mal" hoy sería inventar. Lo único que sí se sostiene: **no entra gente**. [I]
- Contraindicio: el 19/11 se perdió un comercio por un recordatorio fijo mal puesto (CLAUDE.md, V49). Hay fricción de producto en el primer contacto, pero con 0 entradas no es la restricción activa. [H/I]
- Dos riesgos de producto latentes que no vemos por falta de volumen: (a) costo por mensaje de WhatsApp (sección 4), (b) commoditización de la función básica (sección 3.2).

### 2.3 Qué dato falta (y cómo se obtiene, en orden)

1. **Clics de `/vera?o=<origen>` por origen, últimos 7 y 30 días** (admin.html o Redis). Dice si hay tráfico que no convierte o no hay tráfico.
2. **Alcance, guardados, clics al link de IG/TikTok de los 2 últimos reels.**
3. **Cuántas personas distintas le escribieron a Vera alguna vez, cuántas mandaron un caso, cuántas volvieron al día 2 y al día 7** (cohortes desde n8n).
4. **Billing Hub de Meta (oct-nov)**: si ya se cobraron respuestas.
5. **Mensajes salientes por caso** (promedio) y **costo por consulta de Vera** (Gemini + VirusTotal + Railway). Sin esto no hay unit economics.
6. **Panel de la Chrome Web Store** (países, usuarios semanales) para decidir qué hacer con la extensión.

---

## 3. Casos internacionales

### 3.1 Tabla (modelo, canal, tracción, qué es replicable)

| Caso | Modelo de negocio | Cómo consiguió usuarios / canal | Métricas públicas (fuente y fecha) | Alianzas | Replicable por una empresa chica de Argentina |
|---|---|---|---|---|---|
| **Whoscall / Gogolook (Taiwán)** | Anuncios + suscripción premium (B2C, 66% de los ingresos [9]); B2B (Watchmen en la Bolsa de Taiwán, ScamAdviser adquirida) y fintech | Base de datos propia de teléfonos, webs y wallets cripto; apps preinstaladas/alianzas con telcos; 100 M de descargas [8] | Ingresos 2024: NT$867 M (+12%), margen bruto ~90%, CAGR 44% en 5 años; Tailandia pasó a ser su mayor mercado [8] (19/03/2025) | Telco StarHub (Singapur): app "ScamSafe", 6 meses gratis y luego suscripción (08/2025) [9]; gobiernos | **Sí en la idea de fondo**: el activo es la base de datos local, no la app. **No** en preinstalación ni en escala. Para nosotros: base de entidades reportadas + alianza con 1 operador chico/cooperativa. |
| **Truecaller** | Anuncios (63% de 2025), Premium (19%), Truecaller for Business (17%) [11] | Preinstalación en celulares, viralidad por identificar llamadas, países foco (Colombia, Nigeria, EE.UU.) [10] | Ingresos 2025 SEK 1.912 M; 4,06 M suscriptores pagos 3T 2026; conversión 0,75%; un pago genera ~40× un gratuito [10][11][12] | Operadores, OEM | **Parcial**: la lección es que **Colombia es mercado foco de Truecaller** (competencia fuerte ahí). Premium convierte menos de 1%. |
| **Malwarebytes ScamGuard** | Freemium; planes desde US$59,99/año (hasta US$139,99) [13] | Base instalada de antivirus; app móvil | Precios públicos; sin cifra de usuarios hallada | Ecosistema propio | **No** como canal; **sí como ancla de precio**: lo que se cobra en EE.UU. por revisar estafas con IA. |
| **Norton Genie** | Gratis, como puerta de entrada a Norton 360 (plan "con Scam Protection IA" desde US$19,99 el primer año) [13] | Marca y base de clientes | Sin cifras de uso halladas | Propio | Nada replicable en canal; **confirma que la función básica se regala**. |
| **McAfee Scam Detector** | Incluido en todos los planes; desde US$119,99/año [13] | Base instalada | Sin cifras halladas | Propio | Idem. |
| **Trend Micro ScamCheck** | App incluida en el paquete hogar; ofertas US$29,95 y US$109,95 [searched: trendmicro.com] | Base instalada | Sin cifras halladas | Propio | Idem. |
| **Bitdefender Scamio** | **Gratis**; analiza texto, links, capturas y QR vía web, Messenger, **WhatsApp** y Discord [14] | Marca Bitdefender, blog y notas de prensa | Sin cifras halladas (03/2026) | Propio | **Competidor directo de funciones y de canal** (WhatsApp). No verifiqué su soporte de español ni de Argentina. |
| **Google Messages / Circle to Search** | Gratis, nativo en Android | Preinstalado | "Scam Detection" para chats disponible en Argentina, Chile, Colombia, México, Paraguay, Perú, España, Uruguay y otros (lista oficial de Google) [16]; Circle to Search revisa SMS sospechosos (15/10/2026) [17] | Propio | **Es la amenaza principal de "revisar un mensaje"**. No replicable: se compite con dato local y atención, no con detección genérica. |
| **Meta / WhatsApp** | Gratis, dentro de la app | Nativo | 03/2026: nuevas herramientas antiestafas, advertencia de vinculación de dispositivos y alerta en chats con IA en el dispositivo [15] | Propio | Idem. |
| **Hiya** | B2B con operadores (llamadas de marca, protección de red); app de consumo | Operadores y fabricantes; Telefónica figura entre sus clientes [36] | App con 500 mil descargas en su listado; sin cifras de ingresos halladas | Telefónica y otros | **El modelo es el B2B2C vía operador**, inalcanzable en 30 días; sí como horizonte 2027. |
| **ScamShield (Singapur)** | Gobierno/policía, gratis | Campañas oficiales | Pérdidas por estafas 2025: S$913 M [20]; **descargas: no encontré cifra** | Policía | **No replicable como producto**; sí como argumento: los gobiernos empujan una app oficial, y las empresas chicas se integran como canal. |
| **Scamwatch / National Anti-Scam Centre (Australia)** | Gobierno | — | **No lo pude verificar en esta ronda** | — | Sin dato. |
| **Stop Scams UK** | Consorcio de 17 miembros (bancos, telcos, tecnológicas) financiado por cuotas de los miembros [19] | Industria | Miembros: Barclays, BT, HSBC, Lloyds, Google, Meta, Microsoft y otros [19] | Bancos + telcos + plataformas | **Modelo a mirar para 2027**: sociedad entre bancos y plataformas; una empresa chica entra como proveedor de datos/canal, no como miembro. |
| **Sanchar Saathi (India)** | Gobierno | Gobierno impulsó la instalación | 14 M de descargas; 4,2 M de teléfonos bloqueados; 30 M de conexiones fraudulentas terminadas (Reuters, 02/12/2025) [18] | Operadores obligados | No replicable; muestra que **el canal masivo lo dan los operadores y el Estado**. |
| **Bots de verificación por WhatsApp (Maldita, Chequeado, Deepfakes Analysis Unit India)** | Gratis; financiados por medios, fundaciones o Meta | Prensa propia y alianza con Meta (DAU/MCA, 03/2024) [21]; bots de Maldita [22] y Chequeado [23] | **No encontré cifras de usuarios** | Meta, IFCN | **Sí**: la alianza con un chequeador/medio como canal y credibilidad cuesta poco. |
| **fraude.uy (Uruguay)** | Gratis, sin registro; bot de WhatsApp propio; "no almacena capturas ni mensajes" [24] | Cara pública del creador, TV (Canal 5), notas de medios | 22,4 mil seguidores en IG al 17/11 (capturas de Germán); sin cifras de uso | Medios | **Sí y es la lección más barata**: el creador con cara + medios locales + transparencia. Y es un incumbente en Uruguay. |

### 3.2 Qué enseñan estos casos (síntesis)

1. **Nadie importante cobra por "revisar un mensaje" suelto.** Se regala o viene incluido (Norton, McAfee, Google, Meta, Scamio). El que cobra, vende un **paquete** (antivirus + identidad) o una **base de datos** a empresas. [H]
2. **Los ingresos grandes están en B2B y operadores**, y en el dato propio (Whoscall: base de datos; Truecaller: for Business 17% de ventas). [H]
3. **La conversión de consumo es baja** (Truecaller 0,75%). Con 0,75% o incluso 5% no se llega a 100 pagos sin miles de usuarios. [I]
4. **La distribución viene de un tercero con base instalada** (celular, operador, banco, Estado, medio). Una empresa chica la consigue con **alianzas por segmento**, no con volumen propio. [I]
5. **La confianza visible (cara del fundador, TV, "no guardamos tus datos") sirvió a fraude.uy.** Es replicable. [H/I]

---

## 4. Riesgos críticos verificados

### 4.1 Política de Meta sobre chatbots de IA (¿Vera queda afuera?)

- **Hecho [1][2][3]:** desde el **15/01/2026** (y desde el 15/10/2025 para altas nuevas) los términos de WhatsApp Business **prohíben a los "proveedores de IA"** usar la plataforma **cuando la IA es la funcionalidad principal** (no incidental o accesoria): LLM, plataformas de IA generativa y **asistentes de propósito general**. Meta decide qué es "principal". Una empresa que usa un bot para atención al cliente no queda alcanzada (ejemplo de TechCrunch: una agencia de viajes).
- **Inferencia:** Vera es un servicio **especializado y acotado** (verificar estafas), no un "preguntame cualquier cosa" ni vendemos un modelo de IA. Lo razonable es que **no esté en la restricción**. Pero el punto frágil es "funcionalidad principal": Vera **es** un producto de IA. La clasificación la hace Meta, no nosotros. **Riesgo: bajo a medio, y con impacto alto** (perder el canal principal).
- **Qué cambia, lo que pido hacer (gratis):** (1) que Vera **rechace preguntas fuera del tema antiestafas** (hoy responde dudas sobre planes y herramienta, que es atención al cliente; está bien); (2) categoría y descripción del perfil de WhatsApp Business como "servicio antiestafas / seguridad"; (3) **consulta escrita a Meta o a quien provee el acceso** (Evolution/instancia) pidiendo confirmación; (4) mantener **web (/agente) y extensión** como canales de respaldo.

### 4.2 Costos de WhatsApp (no es gratis como dice CLAUDE.md)

- **Hecho [4][5][6]:** Meta cobra **por mensaje entregado**. Los mensajes del cliente a la empresa son gratis. Desde el **01/10/2026**, las **respuestas libres** (servicio) dentro de la ventana de 24 h son gratis **solo las primeras 1.000 por número y por mes**; después se cobran **a la tarifa "utilidad" del país**. **Argentina: marketing US$0,0618; utilidad, autenticación y servicio US$0,0260.** México: US$0,0397 marketing y US$0,0085 el resto. España: US$0,0707 y US$0,0200. (Las tarifas las reproducen terceros —aissist.io, Whapi, Nonito— de la tabla de Meta; la página oficial de Meta usa tablas descargables que no leí.)
- **Excepción útil:** si la persona entra por un anuncio "Click to WhatsApp" o el botón de Facebook, Meta no cobra los mensajes durante una ventana (la página de Meta dice **72 h** [4]; un proveedor dice hasta 7 días [5]: **contradicción sin resolver**).
- **Efecto en nuestro negocio [S]:** si un usuario del plan Individual genera 30 mensajes salientes al mes (por ejemplo 15 casos × 2 mensajes, texto + tarjeta), el costo de Meta es 30 × US$0,026 = **US$0,78**, o sea **~28% del precio** ($5.000 ≈ US$2,78). Con pocos usuarios no se llega a las 1.000 gratis por número, pero con 100 pagos y ~15 casos cada uno (3.000 mensajes) sí.
- **Alerta del lunes fuera de la ventana de 24 h:** requiere plantilla de marketing (US$0,0618 en Argentina). La decisión del 14/10 de no usar plantillas se sostiene.
- **A verificar ya:** Billing Hub de Meta (oct-nov) y cuántos mensajes salientes por caso manda Vera. Posible mitigación: **un solo mensaje por caso** (el semáforo con el texto, sin tarjeta aparte salvo pedido).
- **Dato adicional [7]:** la página de precios de Meta compara un servicio de agente de IA de terceros (~9 centavos por mensaje) con su propio "Meta Business Agent" (~4-5 centavos). Es señal de que Meta va a ofrecer agentes de IA nativos a empresas, no solo a consumidores.

### 4.3 Protección de datos (CBU, teléfonos, capturas)

| País | Norma y estado | Qué implica para Vera | Verificación |
|---|---|---|---|
| **Argentina** | Ley 25.326 (2000), autoridad AAIP; hay proyectos de reforma pendientes; la base de datos con datos personales se inscribe en el Registro Nacional y no hacerlo es infracción grave (Res. 126/2024) [33] | Vera recibe teléfonos, CBU y capturas con datos de terceros y de la víctima. Hacen falta: política de privacidad clara, finalidad, retención mínima, y **revisar si hay inscripción de la base**. | Fuente secundaria; **consultar a un abogado** |
| **Uruguay** | Ley 18.331 y URCDP (conocimiento previo) | Similar a Argentina; fraude.uy se vende como "no almacena" | **No verificado en esta ronda** |
| **México** | Nuevo texto de la LFPDPPP en vigor desde 21/03/2025; autoridad: Secretaría Anticorrupción y Buen Gobierno (sustituyó al INAI) [33] | Exige aviso de privacidad y bases legales | Fuente secundaria |
| **Colombia** | Ley 1581/2012, SIC; el registro de bases (RNBD) obliga a quien tiene activos de más de 100.000 UVT [33] | Poco riesgo de registro para una empresa chica | Fuente secundaria |
| **Chile** | Ley 21.719. Se fijó el 01/12/2026, pero **la Ley 21.855 (Diario Oficial 23/11/2026) la movió al 15/10/2027** [34] | Ya hay tiempo: la ley más exigente de la región no rige aún | **Una sola fuente**: verificar en BCN/LeyChile |
| **Perú, Paraguay, España, EE.UU.** | — | España: RGPD + Ley de IA de la UE: costo de cumplimiento alto | **No verificado** |

Conclusión [I]: **no hay barrera legal que impida operar**, pero el tratamiento de CBU/teléfonos de terceros requiere reglas explícitas. En Argentina, hoy, se necesita una revisión legal antes de firmar con una entidad financiera (que va a pedir cláusulas de tratamiento de datos).

### 4.4 Riesgo de que lo hagan gratis Google, Meta o los bancos

- **Ya está pasando [H]:** Google (Scam Detection en Messages disponible en Argentina, Chile, Colombia, México, Paraguay, Perú, España, Uruguay y más [16]; Circle to Search para SMS, 15/10/2026 [17]); Meta (03/2026 [15]); Bitdefender Scamio gratis en WhatsApp [14]; **BCRA obliga a bancos y billeteras** a tener programa antifraude, campañas de educación y canales de denuncia (Com. A 8471, vigente 01/12/2026 para bancos) [26][27].
- **Qué sigue sin cubrir [I]:** esas soluciones ven el mensaje, no la **realidad local** (¿ese alias existe como cuenta mula?, ¿ese dominio imitó a ARCA ayer?). Además el propio BCRA/industria señala que **telcos, redes y tiendas de apps quedan fuera del alcance regulatorio** [27], donde está el origen del engaño.
- **Probabilidad [S]:** que la detección genérica sea gratis en 12 meses para la mayoría de los usuarios de Android: alta (>80%). Por eso la ventaja debe estar en dato local, atención, B2B y familia.

---

## 5. Expansión: matriz de decisión

Puntajes 0 a 5 por criterio (5 = mejor para nosotros); ponderación entre paréntesis; total sobre 100 = Σ(puntaje × peso) × 20. **Los puntajes son juicio mío sobre los datos de la nota; donde no encontré dato lo marco.**

| Criterio (peso) | México | Chile | Uruguay | Colombia | Perú | Paraguay | España | EE.UU. hispano |
|---|---|---|---|---|---|---|---|---|
| Fraude reportado (20%) | 5 | 4 | 2 | 3 | 3 | 1 | 4 | 3 |
| WhatsApp (15%) | 5 | 5 | 5 | 5 | 4 | 5 | 5 | 3 |
| Competencia local, 5 = poca (15%) | 3 | 3 | 1 | 2 | 3 | 4 | 2 | 3 |
| Regulación, 5 = fácil (10%) | 3 | 2 | 4 | 3 | 3 | 4 | 1 | 3 |
| Canales de pago (10%) | 5 | 4 | 5 | 4 | 4 | 2 | 3 | 4 |
| Costo de adquirir usuarios, 5 = barato (10%) | 3 | 3 | 4 | 4 | 4 | 5 | 2 | 1 |
| Localización, 5 = poca (10%) | 2 | 4 | 5 | 3 | 3 | 4 | 3 | 3 |
| Aliados posibles (10%) | 4 | 3 | 3 | 3 | 3 | 2 | 4 | 3 |
| **Total /100** | **78** | **72** | **68** | **67** | **67** | **65** | **63** | **58** |

Sustento de los criterios principales:
- **Fraude:** Chile: 23% perdió dinero por estafas digitales en 2025, pérdida mediana CLP 1.307.129, el vishing 29% de las causas (TransUnion, encuesta a 499 personas, 2026) [28]. Uruguay: 8% perdió dinero en 2025 (5% en 2024) [29]. México: CONDUSEF, 22.199 reclamaciones a 03/2026, 37,4% por posible fraude [30] (otras fuentes secundarias dan "8,1 millones" y "2,48 millones" de reclamos del primer semestre 2025; **no coinciden**, usar solo CONDUSEF). Perú: más de 42.000 denuncias por delitos informáticos en 2025, contra unas 18.000 en 2021 [31] (publicación sin fuente primaria). España: 488.426 ciberdelitos en 2025 (+5,1%), con 430.493 estafas informáticas (88%) [32]. Argentina: 50.155 estafas virtuales denunciadas en 2025, +44% vs 2023 (SNIC citado por [25]). **Colombia y Paraguay: no encontré cifra oficial**; sus puntajes son prudentes. EE.UU.: FBI IC3 2025, US$20.877 M de pérdidas, pero **no hallé el recorte hispano**.
- **WhatsApp:** un blog sectorial da 90-94% de penetración en Argentina, Colombia, México y Chile [35] (metodología no clara). Sin dato de Perú, Uruguay, Paraguay y España (sé por conocimiento general que WhatsApp domina en España y la región, sin cifra propia).
- **Pagos:** Mercado Pago opera en México, Chile, Colombia, Perú y Uruguay (conocimiento previo, **no verificado aquí**). Para España y EE.UU. se usaría Polar con tarjeta.
- **Costo de adquisición, aliados y localización:** juicio mío; **no medí CPM de Meta por país**.

**Sensibilidad:** con la localización y el costo de adquisición al doble de peso (para reflejar que somos una empresa chica; recalculado sobre 100), México baja a 73,3, Uruguay y Chile suben a 71,7 y Paraguay a 69,2: **la diferencia con México se achica a 1,6 puntos**, o sea un empate técnico entre México, Chile y Uruguay, con Chile como el de menor competencia local que Uruguay y menor localización que México.

### Recomendación

- **Primer país: Chile.** Razones: 23% de los encuestados perdió dinero y la pérdida mediana es alta (CLP 1,3 M [28]); localización moderada (RUT, CuentaRUT/Redcompra, bancos, SII, Correos de Chile, Mercado Pago); la nueva ley de datos recién rige el 15/10/2027 [34] (ventana para entrar y diseñar bien); sin un competidor local de peso detectado (no busqué a fondo).
- **Segundo país: México**, pero **solo con aliado local** (CONDUSEF, bancos, medio), porque el esfuerzo de localización es el mayor (CLABE, SPEI, CURP, RFC, SAT, jerga) y Google/bancos ya están fuertes.
- **No atacar Uruguay**: fraude.uy es incumbente gratis con TV. Pero **localizar gratis dentro de Vera** (UTE, OCA, SUCIVE, BROU, +598, Cibercrimen) porque ya llegan consultas.
- **Condición para gastar un peso en otro país:** ver "criterios de muerte" (sección 8): antes hace falta 1 señal de pagos en Argentina.
- **Qué hay que localizar para Chile:** identificadores (RUT, CuentaRUT, número de cuenta chilena), marcas (BancoEstado, SII, Correos de Chile, Chilexpress, Starken, Mach, Tenpo), jerga ("cuenta vista", "transferencia"), números de denuncia, el "Observatorio de Chile" con fuentes locales, precio local en CLP vía Polar o Mercado Pago, y aviso de privacidad.

---

## 6. Qué mejorar en Vera y qué crear (priorizado)

Fórmula: **Prioridad = (Impacto × Evidencia) ÷ Esfuerzo**, cada uno de 1 a 5 (Esfuerzo 5 = mucho). Impacto = efecto en pagos y viralidad.

| # | Iniciativa | Impacto | Evidencia | Esfuerzo | Prioridad |
|---|---|---|---|---|---|
| 1 | **Medición del embudo**: eventos "primer caso", día 2, día 7, origen; tablero simple | 5 | 5 | 1 | **25,0** |
| 2 | **Costo de mensajes de WhatsApp**: verificar facturación, 1 mensaje por caso, usar anuncios Click-to-WhatsApp para entrar a ventana gratis | 5 | 4 | 1 | **20,0** |
| 3 | **Vera para organizaciones (B2B2C)**: número/branding propio por entidad, panel con amenazas agregadas de sus socios, informe mensual; vender con el motivo BCRA | 5 | 3 | 3 | **5,0** |
| 4 | **Observatorio como producto de datos**: datos abiertos mensuales con licencia clara (CC-BY), informe de prensa, base agregada de dominios/alias/teléfonos reportados (sin datos personales) | 5 | 3 | 3 | **5,0** |
| 5 | **Verificador embebible** ("consultá antes de transferir") para webs de entidades: widget + API sobre la base anterior | 4 | 3 | 3 | **4,0** |
| 6 | **Modo familia con alertas** (el hijo/a protege a su mamá): reenvío al guardián, informe semanal | 4 | 3 | 3 | **4,0** |
| 7 | **Entrada sin fricción en la web** (pegar mensaje en la portada, 3 consultas, un CTA a WhatsApp) | 4 | 3 | 2 | **6,0** |
| 8 | **Credibilidad visible**: cara del fundador, "qué guardamos y qué no" (si es cierto), Germán en medios | 4 | 4 | 2 | **8,0** |
| 9 | Localización Chile | 3 | 2 | 3 | 2,0 |
| 10 | Detección de voz clonada / audios sintéticos | 3 | 3 | 4 | 2,25 |
| 11 | Alianza con un operador o banco grande | 5 | 2 | 5 | 2,0 |

Orden de ejecución sugerido: **1, 2** (esta semana) → **8, 7** → **3, 4** (piloto) → 5, 6 → 9-11 solo si se cumplen los hitos.

### 6.1 B2B / B2B2C: modelo, casos, precios

- **Quién compra y por qué ahora [H/I]:** bancos desde 01/12/2026 y billeteras hasta 09/2027 deben tener programa antifraude, **campañas de educación al usuario** y **múltiples canales de denuncia** (Com. A 8471); además un **score de riesgo por persona** (A 8473) [27]. Vera + Observatorio encaja en "educación" y "canal de consulta preventiva". **Las grandes entidades ya tienen áreas antifraude; vamos al segmento que no puede armar eso solo**: cooperativas, mutuales, fintech chicas, aseguradoras, municipios, colegios profesionales, gremios, cámaras de comercio.
- **Casos reales de modelos de contrato [H]:** (a) Whoscall–StarHub: marca blanca ("ScamSafe") con 6 meses gratis para los usuarios y luego suscripción [9]; (b) Stop Scams UK: **cuota de membresía** de bancos, telcos y plataformas [19]; (c) Truecaller for Business: ingresos B2B 17% de sus ventas, **churn de ingresos de 2,7% en 4T 2024** en su plataforma de empresas verificadas [10][11]; (d) Gogolook: ScamAdviser vende **tecnología antiestafas a e-commerce, ciberseguridad y redes**; Watchmen adoptada por la Bolsa de Taiwán [8].
- **Precios B2B públicos: no encontré ninguno** (ni de Whoscall, Hiya, Truecaller for Business ni ScamAdviser). No inventamos benchmarks.
- **Hipótesis de precio para validar [S]:** (1) **Piloto gratis 30 días** para hasta 100 socios de la entidad (a cambio de datos agregados y de un caso de éxito); (2) luego **abono por entidad** que cubra N asientos y un informe mensual. Punto de partida desde nuestra lista: el plan Empresas $125.000/25 personas = **$5.000 por persona**, igual al Individual: se puede ofrecer como **piso**, y negociar por volumen. Sin aprobación de Germán no se manda ninguna cifra.
- **Qué pueden pagar:** presupuesto de cumplimiento del BCRA (gobierno, auditoría, campañas) [27]. **Dato que falta:** si existe presupuesto asignado en esas entidades; se descubre en las primeras 3 reuniones.

### 6.2 Datos propios que construyen ventaja defendible

1. **Observatorio de Fraude Digital** (ranking, fichas, archivo): ya es dato propio y citable. Falta continuidad mensual y formato reutilizable por prensa y entidades.
2. **Base de entidades reportadas** (dominios, alias/CBU, teléfonos), **agregada y sin datos personales**: es el equivalente al activo de Whoscall [8]. Hoy se guarda solo `{id, modalidad, riesgo, origen, fecha}` (CLAUDE.md, 19/11). Hay que decidir si se amplía a dominios (bajo riesgo legal) y cómo se trata el CBU/alias (**revisión legal antes**).
3. **Conocimiento de marcas y organismos argentinos** (ARCA, PAMI, Mercado Pago, Correo Argentino, bancos): lo que un detector global no tiene.
4. **Cohortes de casos reales** como evidencia para la prensa y los pilotos ("4 de cada 10", ya usado).

---

## 7. Plan de validación de 30 días (01/12 al 31/12/2026)

Reglas del dueño: un agente por vez, una tarea por día de lunes a viernes, sin gastar plata sin aprobación, mails a terceros desde info@ con firma "Mg. Germán Aguilar".

| Fecha | Qué | Responsable | Métrica / criterio de "hecho" |
|---|---|---|---|
| 01-03/12 | Capturas pendientes: clics `/vera?o=`, Search Console 7 días, panel Chrome Web Store, alcance de los 2 reels, Billing Hub de Meta (oct-nov) | **Germán** | 5 capturas entregadas |
| 02/12 | Medir mensajes salientes por caso y costo por consulta | `vera-n8n` | Promedio calculado de las últimas ejecuciones |
| 03/12 | Reanudar actualización del Observatorio (parado desde 26/11) | `vera-n8n` + `seo-guias` | `datos.json` con fecha ≥03/12 |
| 04/12 | Piloto de 1 mensaje por caso (sin tarjeta aparte) en un subconjunto | `vera-n8n` (aprueba Germán) | Mensajes por caso bajan ≥30% |
| 05/12 | Lista de **30 entidades** (cooperativas, mutuales, fintech chicas, aseguradoras, municipios, colegios profesionales) con contacto institucional | `comercial` | 30 filas con nombre, rubro, canal y motivo BCRA |
| 08-12/12 | **Mail 1 desde info@** + propuesta de piloto gratis de 30 días (1 página) y una pieza de prensa con datos del Observatorio | `comercial` + `relaciones` (borrador en Zoho, aprueba Germán) | 30 enviados; objetivo: 6 respuestas, 3 reuniones (estimación mía) |
| 09/12 | Revisión legal básica: política de privacidad, CBU/alias, contrato de piloto | **Germán / abogado** | Texto de privacidad actualizado y cláusula de piloto |
| 10-12/12 | Prueba de adquisición con **tope de gasto** (anuncio Click-to-WhatsApp, mensaje de un caso real con la marca local del caso) | `marketing` (aprueba Germán el monto) | Costo por persona que manda su primer caso; objetivo de referencia: bajo US$3 [S] |
| 15/12 | **Punto de control 1** (ver criterios) | `estrategia` | Decide seguir, ajustar o matar |
| 16-19/12 | Entrada sin fricción en la web + credibilidad visible (cara del fundador, "qué guardamos") | `redes` / `marketing` | Clics `/agente` → casos |
| 17/12 | Localizar UY (UTE, OCA, SUCIVE, BROU, +598) | `vera-n8n` | Consultas UY respondidas sin error |
| 22/12 | Segunda ronda de contacto (seguimiento y 20 entidades más) | `comercial` | ≥1 piloto firmado |
| 23-30/12 | Cierre: informe del Observatorio 2026 para prensa y entidades; evaluación de Chile | `seo-guias` + `estrategia` | Informe publicado; decisión de Chile por escrito |
| 31/12 | **Punto de control 2** | `estrategia` + Germán | Cuántos "clientes" (según definición de Germán) |

**Criterios de matar la idea:**

| Idea | Se mata si... | Fecha | Qué se hace entonces |
|---|---|---|---|
| **A. Adquisición B2C pagada** | Con el gasto aprobado, el costo por primera consulta es >US$6 o hay <20 personas nuevas con caso | 15/12 | Se suspende la pauta B2C; se concentra todo en B2B2C y en los canales de prensa |
| **B. B2B2C (piloto con entidades)** | De 30 contactos, <3 reuniones al 15/12 o 0 pilotos aceptados al 31/12 | 31/12 | Se descarta el B2B2C para entidades; se prueba solo con municipios y gremios, o se vuelve a B2C |
| **C. Mensajes de WhatsApp** | El costo de Meta por usuario activo supera el 30% del precio del plan | 05/12 | Se baja a 1 mensaje por caso; si no alcanza, se mueve la atención a la web y a la extensión y se ajusta precio |
| **D. Expansión** | No se cumple una señal de pago en Argentina (≥1 piloto B2B o ≥10 pagos) | 31/12 | No se gasta en otro país; solo la localización gratuita de Uruguay |
| **E. Meta bloquea el canal** | Meta no confirma que Vera queda afuera de la restricción | 31/12 | Plan B: web + extensión + otro canal (Telegram/SMS) |

**Sobre el objetivo de 100 pagos:** el supuesto del propio proyecto es que pagaría 1 de cada 5 que prueban [S]: **500 pruebas en 30 días = ~17 por día**. Con el embudo en cero, la meta solo es alcanzable si "cliente" cuenta **personas dentro de un convenio** (4 contratos Empresas de 25 personas = 100 asientos). Es la **decisión 2** de abajo.

---

## 8. Qué no hacer, y por qué

1. **No contar las instalaciones de la extensión como éxito ni gastar tiempo en ella** hasta ver quién la usa: 93% Rumania, 3 usuarios semanales. [H]
2. **No expandir de pago a ningún país** antes de una señal de pago en Argentina: no hay base de pagos ni conversión conocida. [I]
3. **No competir en "detección de mensajes gratis"**: Google, Meta y Bitdefender ya la dan. [H]
4. **No volver a pedir plantillas pagas de Meta** (se mantiene la decisión del 14/10): US$0,0618 por mensaje de marketing en Argentina; solo con ingresos. [H]
5. **No sumar funciones de producto (más tipos de análisis) sin tráfico**: Vera ya cubre más que fraude.uy y Scamio en alcance; falta gente, no funciones. [I]
6. **No seguir produciendo reels sin medir su alcance y sus clics**: sin captura de métricas no se sabe qué gancho sirve. [I]
7. **No mandar propuestas con cifras a entidades sin aprobación de Germán** ni prometer reembolsos o garantías. [Regla]
8. **No ampliar la base de datos de entidades reportadas con CBU/alias/teléfonos** sin revisión legal. [I]

---

## 9. Fuentes

1. TechCrunch, 18/10/2025: https://techcrunch.com/2025/10/18/whatssapp-changes-its-terms-to-bar-general-purpose-chatbots-from-its-platform/
2. Meta for Developers, política de precios para proveedores de IA: https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/ai-providers
3. Resúmenes secundarios de los términos (repzo.com/guides/ai-agents-for-customer-support; upperfloor.ai/en/blog/meta-policy-ai-agents; Alibaba Cloud, guía de política de IA de WhatsApp 2026).
4. WhatsApp Business Platform, precios: https://whatsappbusiness.com/products/platform-pricing/
5. aissist.io, "WhatsApp Business API Pricing 2026" (21/10/2026, act. 19/11/2026): https://aissist.io/insights/whatsapp-business-api-pricing
6. Whapi, tarifas por país (rate card del 01/10/2026): https://usewhapi.com/whatsapp-api-pricing/
7. Meta for Developers, precios: https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing
8. Gogolook, 19/03/2025: https://gogolook.com/newsroom/ling-dao-quan-qiu-ai-fang-zha-chan-ye-gogolook-zui-kuai-si-yue-di-gai-lie-yi-ban-ban
9. Gogolook, presentación a inversores, 13/11/2025 (PDF en cdn.prod.website-files.com, fragmento: Whoscall 66% de ingresos; StarHub/ScamSafe, 6 meses gratis).
10. Truecaller, Informe de cierre 2024 (4T 2024).
11. Inderes, "Equity Brief: Truecaller" (nov. 2026): https://www.inderes.fi/en/research/equity-brief-truecaller
12. Truecaller, 4 millones de suscriptores, 10/03/2026: https://view.news.eu.nasdaq.com/view?id=baefae8a496078aa1a5edd99eb049fb51&lang=en&src=micro
13. Malwarebytes, "Best scam detection tools 2026": https://www.malwarebytes.com/solutions/best-scam-detection-tools
14. Bitdefender, 12/03/2026: https://www.bitdefender.com/en-us/blog/hotforsecurity/meta-new-anti-scam
15. Meta, 03/2026: https://about.fb.com/news/2026/03/meta-launches-new-anti-scam-tools-deploys-ai-technology-to-fight-scammers-and-protect-people/
16. Google, Android Help, Scam Detection (lista de países): https://support.google.com/android/answer/18633392?hl=en
17. Google, 15/10/2026: https://blog.google/innovation-and-ai/technology/safety-security/circle-to-search-android-text-message-scams/
18. Reuters, 02/12/2025: https://www.reuters.com/sustainability/boards-policy-regulation/what-is-indias-politically-contentious-sanchar-saathi-cyber-safety-app-2025-12-02/
19. Stop Scams UK (miembros): https://stopscamsuk.org.uk/about/our-members/ ; Computer Weekly: https://www.computerweekly.com/news/366640819/Stop-Scams-steps-up-to-online-fraud-challenge
20. The Star, 25/02/2026 (Singapur, pérdidas 2025): https://www.thestar.com.my/aseanplus/aseanplus-news/2026/02/25/singapore-scam-losses-fall-to-s913mil-in-2025-new-trend-of-victims-handing-over-gold-bars-to-syndicates
21. Meta, línea de ayuda de MCA/DAU (02/2024): https://about.fb.com/news/2024/02/mcas-whatsapp-helpline-curbing-the-spread-of-ai-generated-misinformation/ ; https://tattle.co.in/products/dau/
22. Maldita.es, chatbot de WhatsApp: https://www.europeanpressprize.com/article/maldita-es-whatsapp-chatbot/
23. Chequeado, chatbot de WhatsApp (publicación de Facebook, fecha no visible).
24. fraude.uy: https://fraude.uy/ ; El País (Uruguay): https://www.elpais.com.uy/domingo/uruguayo-creo-un-sitio-gratuito-que-permite-detectar-fraudes-electronicos-en-pocos-segundos ; análisis interno `scripts/competencia/2026-11-17-fraude-uy.md`.
25. Sabiduría.ar, resumen de SNIC/CERT.ar/UFECI/FBI (2026): https://blog.sabiduria.ar/toma-de-decision/estafas-virtuales-argentina-datos-oficiales/
26. Rosario3, 26/11/2026: https://www.rosario3.com/ecos365/noticias/estafas-bancarias-el-bcra-ordena-un-plan-antifraude-comun-para-bancos-y-billeteras-virtuales-20261126-0007.html
27. Siglo 21 Soluciones, 26/11/2026 (cita iProUP): https://siglo21soluciones.com/noticias/bcra-programa-antifraude-bancos-billeteras-argentina-2026-11-26
28. TransUnion Chile, H1 2026: https://chile.transunion.com/blog/pr-fraud-trends-h1-2026
29. Telenoche (Uruguay): https://www.telenoche.com.uy/ciencia-y-tecnologia/el-8-los-uruguayos-perdio-dinero-estafas-digitales-2025-n5406494
30. CONDUSEF, gob.mx: https://www.gob.mx/condusef/prensa/condusef-alerta-sobre-incremento-de-fraudes-y-llama-a-fortalecer-la-educacion-financiera
31. Publicaciones sobre denuncias por delitos informáticos en Perú, 2025 (fuente secundaria en redes).
32. Ministerio del Interior de España, balance 2025: https://www.interior.gob.es/opencms/es/detalle/articulo/Los-ciberdelitos-representaron-en-2025-casi-el-20-por-ciento-de-la-criminalidad-total-en-Espana/
33. EngageCompliance, leyes de datos de Latinoamérica: https://www.engagecompliance.co/leyes-proteccion-datos-latinoamerica
34. Anguita & Osorio, Ley 21.855: https://www.anguitaosorio.cl/es/ley-datos-diciembre-2026/
35. KeroIA, WhatsApp en LATAM 2026: https://www.keroia.io/blog/whatsapp-ventas-latam-2026
36. Hiya: https://www.hiya.com/

---

## 10. Qué no pude verificar

- **Meta:** el texto literal de los términos y la tabla oficial de tarifas (solo vi reproducciones de terceros y el resumen de la página de Meta). No sé si la instancia "Agente Ciber" ya está recibiendo cargos.
- **Si Vera queda dentro o fuera** de la restricción de IA: es interpretación; la decide Meta.
- **Cifras de usuarios** de Scamio, Norton Genie, McAfee Scam Detector, Trend Micro ScamCheck, ScamShield, Scamwatch/NASC, Stop Scams UK, y de los bots de Maldita, Chequeado y DAU. No las hallé.
- **Precios B2B reales** de ninguna empresa antiestafas.
- **Fraude oficial** de Colombia, Paraguay y el recorte hispano de EE.UU.; los datos de México (inconsistentes entre medios), Perú y Uruguay vienen de fuentes secundarias.
- **Penetración de WhatsApp** de Perú, Uruguay, Paraguay y España; el costo por clic o por mil impresiones de Meta por país.
- **Mercado Pago por país** y las leyes de datos de Uruguay, Perú, Paraguay y España (conocimiento previo).
- **Chile Ley 21.855:** una sola fuente; confirmar en LeyChile/BCN.
- **Comunicaciones A 8471 y A 8473 del BCRA:** leí notas de prensa, no el texto oficial.
- **Internos:** costo por consulta de Vera, mensajes por caso, clics por origen, cohortes del embudo, la causa del 93% de instalaciones desde Rumania.

---

## Para el tablero

- **Bitácora:** "Estrategia 01/12: asesoría mejora y expansión (diagnóstico, casos internacionales, riesgos Meta/datos, matriz de 8 países, priorización, plan de 30 días con criterios de matar)."
- **Para vera-n8n:** (1) medir mensajes salientes por caso y costo por consulta; (2) piloto de 1 mensaje por caso; (3) reanudar Observatorio; (4) localizar UY (UTE, OCA, SUCIVE, BROU).
- **Para comercial:** lista de 30 entidades + borrador de piloto (motivo: Com. A 8471 del BCRA). Mails desde info@ con firma "Mg. Germán Aguilar", en borrador.
- **Para seo-guias / relaciones:** informe de cierre del Observatorio 2026 para prensa; acercamiento a un chequeador/medio como canal.
- **Para marketing:** propuesta de prueba de adquisición con tope, sin ejecutar hasta aprobación; medir clics por origen.
- **Para analista:** tablero de cohortes (primer caso, día 2, día 7), alerta si el costo de Meta supera el 30% del plan.
- **Necesita a Germán (aprobaciones):** ver las 5 decisiones en el reporte.
