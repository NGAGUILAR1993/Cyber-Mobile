# Lunes 07/12/2026: lo que solo Germán puede hacer

Preparado el sábado 05/12 para que el lunes lleve el mínimo tiempo. Meta vigente: **100 contratos de empresa o entidad al 31/12/2026** (`scripts/OBJETIVO.md`). Honestidad primero: hoy hay 0 contratos y el primer corte del piloto es el 15/12, así que cada día que no sale un mail es un día menos de los 24 que quedan. Los agentes ya dejaron todo lo demás listo; esto es lo único que no pueden hacer.

## Tiempo total y mínimo
- **Todo junto: unos 2 h 15 min** (la suma de abajo; la rotación de claves es lo más largo).
- **Si solo tenés 30 minutos:** hacé **(a)** enviar los 5 borradores (20 min), **(c)** decir "mergealo" y aprobar el token (5 min) y **(d)** pasar el número de prueba (5 min). Eso es lo que más acerca a la meta. Lo demás se corre sin romper nada, salvo la rotación de claves, que ya lleva 6 semanas de retraso (ver ítem b).
- Estas estimaciones son mías, no medidas. Si algo tarda más, hacé primero la parte de arriba de la lista.

## Orden por valor para la meta

### 1. (a) Enviar los 5 borradores del piloto B2B (20 min)
- **Qué es:** los 5 borradores de la primera tanda están en Zoho (carpeta de borradores de info@cybermobile.com.ar). Cada uno lleva adjunta la oferta del piloto, que hay que exportar a PDF desde `scripts/comercial/piloto-b2b/oferta-piloto.md`.
- **Pasos:**
  1. Exportar `oferta-piloto.md` a PDF (un agente lo deja listo si lo pedís antes; si no, imprimir a PDF desde la vista del archivo).
  2. Abrir cada borrador en Zoho, leerlo (1 min), adjuntar el PDF y enviar.
  3. Marcar en `scripts/comercial/piloto-b2b/seguimiento.csv` cuáles salieron (se lo podés pedir a `comercial`).
- **Cuánto lleva:** 20 min (5 min de PDF, 3 min por mail).
- **Si no se hace esta semana:** se pierde la primera tanda, el corte del 15/12 queda sin datos y el piloto no llega a firmar nada antes del 31/12. **Es el ítem con más valor.**

### 2. (c) Decir "mergealo" para el PR #188 y aprobar el token de administración (5 min)
- **Qué es:** el PR #188 está listo para unir una vez que `seguridad.yml` esté en verde; solo se une cuando vos lo decís. En el panel del Centro de Mando está la fila **2026-12-04-token-admin**, que pide tu aprobación.
- **Cuánto lleva:** 5 min (1 min la frase, 4 min leer y aprobar).
- **Si no se hace:** el cambio y la medida de administración quedan trabados; no rompe nada hoy pero frena trabajo de los agentes.

### 3. (d) Pasar a Vera un número de WhatsApp que nunca le escribió (5 min)
- **Qué es:** la prueba de punta a punta de la V52 (prueba por uso de 5 casos, ejemplo en la bienvenida, fugas de pago arregladas). Hace falta un número "virgen": otro celular, el de un familiar o una línea nueva.
- **Pasos:**
  1. Desde ese número, escribirle a Vera (+54 9 11 7059-8505) y mandar un link, un CBU y una captura.
  2. Anotar si aparece la bienvenida con ejemplo y el contador de casos (5).
  3. Pasar una captura a `vera-n8n`.
- **Cuánto lleva:** 5 a 10 min.
- **Si no se hace:** la V52 está publicada sin probar con un usuario nuevo. Si hay un error en la bienvenida, lo van a ver los primeros clientes.

### 4. (b) Rotar claves, empezando por las 3 más críticas (60 min en tres tandas de 20)
- **Qué es:** seguir `scripts/seguridad/guia-rotacion-claves-2026-12-05.md`. Primero **Mercado Pago, Meta/WhatsApp y Evolution API** (acceso a dinero y a WhatsApp). Después, si hay tiempo, Railway (contraseña y 2FA).
- **Pasos:** entrar a cada proveedor, generar la clave y pasarla por el canal seguro con los agentes presentes; no pegarla en el chat.
- **Cuánto lleva:** unos 60 min para las 3 primeras; el total de la guía son unos 170 min.
- **Si no se hace esta semana:** las claves expuestas en el historial de n8n y en el incidente de Railway del 21/10 siguen valiendo. No hay señales de uso indebido, pero no es un riesgo que desaparezca solo. Si solo tenés 15 minutos: Railway, contraseña y 2FA.

### 5. (e) Pasar por Vera un mensaje real recibido para la pieza de redes (10 min)
- **Qué es:** regla 15 y 16 del dueño: la imagen real del fraude (el mensaje completo, el mail, el SMS) va a Vera por tu WhatsApp, y la captura de la respuesta real se usa en la pieza.
- **Pasos:** reenviar a Vera un mensaje sospechoso real que te haya llegado (tapar datos tuyos) y mandarle la captura a `redes`.
- **Cuánto lleva:** 10 min.
- **Si no se hace:** redes no puede armar la pieza de la semana; no se inventa ni se recrea.

### 6. (g) Elegir contador y abogado (30 min)
- **Qué es:** decidir a quiénes consultar y pedir turno, con la lista de `scripts/estrategia/preguntas-contador-y-abogado-2026-12-05.md` en mano. El contador primero: la SAS destraba financiamiento y facturación.
- **Cuánto lleva:** unos 30 min entre buscar, llamar o escribir y pedir presupuesto.
- **Si no se hace esta semana:** no hay SAS antes del primer contrato pago, y las presentaciones a Innova CFI o a fondos se corren a 2027. No frena el piloto sin costo.

### 7. (f) Captura del Billing Hub de Meta (5 min)
- **Qué es:** una captura de la pantalla de facturación de Meta (Billing Hub) para que los agentes confirmen el estado de pagos de WhatsApp. Tapar números de tarjeta y datos personales antes de compartirla.
- **Cuánto lleva:** 5 min.
- **Si no se hace:** se sigue sin saber si hay un cobro o un límite pendiente en el canal de Vera. Hay riesgo bajo, pero conviene saber antes de rotar la clave de Meta.

## Resumen en una tabla
| Orden | Ítem | Minutos | Si se corre una semana |
|---|---|---|---|
| 1 | (a) 5 borradores del piloto | 20 | Se pierde el corte del 15/12 |
| 2 | (c) "mergealo" #188 y token | 5 | Trabajo trabado, riesgo bajo |
| 3 | (d) Número virgen para V52 | 5-10 | V52 sin probar con usuarios nuevos |
| 4 | (b) Rotar 3 claves críticas | 60 | Claves expuestas siguen válidas |
| 5 | (e) Mensaje real para redes | 10 | Sin pieza de la semana |
| 6 | (g) Contador y abogado | 30 | Sin SAS antes de fin de año |
| 7 | (f) Captura del Billing Hub | 5 | Se sigue sin ver facturación de Meta |
| | **Total** | **unos 135-140** | |

## Lo que no pude verificar
- Los 5 borradores en Zoho, el PR #188 y la fila del panel: los tomé del pedido, no los vi (Zoho está desconectado desde esta sesión).
- Cuántos contratos puede cerrar el piloto antes del 31/12: es un supuesto, no una proyección.
