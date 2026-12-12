# Propuesta alternativa al simulacro: "Vera Entidades", el programa de protección que paga la organización (12/12/2026)

Pedido de Germán (12/12): el simulacro no lo convence. Quiere un entorno de propuesta donde el caballito de batalla sea el asistente (Vera) y que a organizaciones, asociaciones, pymes y entidades con socios o empleados les interese **asumir el costo para su gente**. Lo que sigue son ideas para decidir; nada se envió ni se publicó.

## La idea en una frase
La entidad contrata un **programa de protección digital con Vera adentro** y lo ofrece como beneficio a sus socios o empleados: cada persona usa Vera por WhatsApp, web o extensión, y la entidad ve un informe agregado y recibe alertas de su sector.

## Por qué una entidad lo pagaría (con fuente)
- **Hay un problema creciente y oficial.** El Estado aprobó el Plan Federal de Lucha contra el Fraude Ciberasistido 2026-2027 (Res. 231/2026, B.O. 16/03/2026: argentina.gob.ar/normativa/nacional/norma-423914). Las estafas de ingeniería social subieron 183% en Argentina según una nota de mercado.com.ar (que cita también un +155% regional del informe BioCatch 2026). Argentina figura segunda en fraude digital de América Latina en el Identity Fraud Report 2026-2027, con tasa de 2,7% (somosjujuy.com.ar). Datos propios: ranking del Observatorio, `/observatorio`.
- **El modelo "lo paga el empleador" existe afuera.** Una guía de un proveedor de beneficios (defend-id.com) cita a Gallagher: 42% de los empleadores tiene interés en protección contra robo de identidad como beneficio voluntario, 8 puntos más que en 2023, y pide como requisitos pago por el empleador y reportes de adopción. **Es fuente secundaria de un proveedor: hay que verificar el dato en Gallagher antes de usarlo en una propuesta.**
- **Argentina todavía no tiene ese producto instalado** en cámaras, colegios y asociaciones (hipótesis a validar con las respuestas de las unas 110 entidades contactadas entre el 04 y el 10/12; hoy contestaron 2).

## Qué incluye el programa (todo gira alrededor de Vera)
1. **Vera de la entidad.** Link, QR y mensaje listo para sumar a los socios o empleados, con cupos pagados por la entidad (50, 100, 150, 200 o 250 personas; precios en `scripts/comercial/aviabue/informe-oferta-reunion-boada-2026-12-09.md`). Sin que cada persona tenga que registrarse ni pagar.
2. **Protocolo "me estafaron, ¿qué hago?".** Una hoja con los primeros 30 minutos (bloquear, llamar al banco, denunciar) y el canal de Vera para analizar el mensaje; con la marca de la entidad.
3. **Alerta del sector.** Cada mes, las estafas que más pegan al rubro de la entidad (turismo, escribanos, farmacias, comercio), con datos del Observatorio, para que la entidad las difunda por sus propios canales.
4. **Informe mensual agregado para la dirección:** personas activas, casos por tipo de estafa y semáforo, sin datos personales ni contenido de los mensajes. Es la prueba de retorno que los compradores piden.
5. **Kit de lanzamiento:** texto para socios, afiche con QR y un video corto de Vera, para que la entidad lo difunda en un día.
6. **Opción familiar a cargo de la persona** (Pack Familiar) para quien quiera proteger a sus padres: suma ingresos sin costo para la entidad.

## Quién paga (modalidades)
- **La entidad, de su presupuesto** (la más simple).
- **La entidad lo suma a la cuota o lo cobra como beneficio opcional** (lo cubre el socio, la entidad solo administra).
- **Un tercero que patrocina** a todo un sector (banco, aseguradora, cooperativa, obra social): reduce sus propias pérdidas por fraude y gana presencia; la entidad lo recibe sin pagar. La Com. A 8471 del BCRA (27/08/2026, vigente en parte desde el 01/12/26) obliga a bancos y fintech a medidas antifraude, y por eso este camino es el de mayor ticket y el más estratégico. Hay que hablarlo con cada banco por separado.

## Lo que existe hoy y lo que falta construir (sin vender lo que no hay)
| Parte | Estado |
|---|---|
| Vera por WhatsApp, web y extensión | Existe |
| Datos y alertas del sector (Observatorio) | Existe; falta formato mensual por rubro |
| Link con origen por entidad (`/vera?o=<entidad>`) | Existe, cuenta clics |
| Cupos por entidad (limitar y contar personas de cada entidad) | **Falta**: requiere un cambio en el flujo de Vera (asociar el número a una entidad) |
| Informe agregado mensual | **Falta**: depende de lo anterior; es un script con Redis |
| Kit de lanzamiento y protocolo | Falta armarlo (trabajo de redes y marketing, sin tocar el flujo) |
| Garantías (disponibilidad, privacidad, acuerdo de tratamiento de datos) | Falta revisión legal; ver `scripts/comercial/aviabue/` |
- Límite técnico: Vera no puede escribirle primero a los socios por WhatsApp (solo dentro de las 24 h desde su último mensaje); la difusión sale por los canales de la entidad.
- Cualquier cambio al flujo de Vera lo hace solo la sesión principal y se prueba con un mensaje real (regla del dueño, 12/12).

## Cómo se compara con el simulacro
El simulacro vende una evaluación puntual; este programa vende una protección continua con Vera y un informe que la entidad puede mostrar a su gente. Reutiliza lo ya armado (Vera, Observatorio, cupos) y deja el simulacro, si se quiere, como una herramienta opcional más adelante.

## Próximos pasos propuestos (a decidir por Germán)
1. Armar un **documento de una hoja** para entidades con este programa y reemplazar el eje del portfolio actual (sin precios en piezas públicas).
2. Construir la parte que falta: **cupos e informe agregado por entidad** (cambio en el flujo, con prueba real).
3. **Validar con las entidades que ya contestaron** (AVIABUE; CACE respondió que todo pasa por ser socio, con cuota de $204.000/año) si pagarían y cuánto, antes de construir todo.
