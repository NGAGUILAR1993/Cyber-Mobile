# V56 (16/12): los nodos de "media reciente" no bloquean la respuesta

Flujo `fFoGJZEQRy0g6Dt1`. Hecho por vera-n8n el 16/12 con el conector de n8n. Sin datos personales ni claves.

## Contexto: versiones sin documentar (V54/V55/V55b)
Después de V53 (`8850a622`, 09/12) se publicaron, sin documento de cambio ni línea en `CLAUDE.md`:
- **V54 / V55 (`c4001b27`):** agregaron el subgrafo de **"texto tras media"** (`Marcar Media Reciente` → `Leer Media Reciente` → `¿Texto Tras Media?`, y `Limpiar Media Reciente` colgado de `Preparar Caso`). Sirve para agrupar una captura con el texto corto que llega justo después (≤60 caracteres, sin link/número, dentro de 90 s) y no analizarlos por separado. En estas versiones también quedó el regex de `numDescargas` ya con el orden correcto `(milm|mil|mm|b|m|k)` ("500 mil" = 500.000).
- **V55b (`c5f92b11`, 12/12 22:01, "German Aguilar (via MCP)"):** arregló el bug del nodo `Marcar Media Reciente`. Estaba con `keyType: automatic` y valor numérico `Date.now()`, y el tipo "automatic" de Redis en n8n no sabe guardar un número → tiraba *"Could not identify the type to set"* y, como estaba con `onError: stop` en el camino de todos los mensajes, **abortaba la respuesta** (6 ejecuciones en error el 11 y 12/12; se perdió un lead externo real). V55b lo pasó a `keyType: string` con `String(Date.now())`. Desde las 22:01 del 12/12 no hubo más errores.

**n8n ya purgó V53, V52e y V51 del historial**: esos versionId ya no se pueden restaurar. El único punto de retorno disponible hoy es V55b.

## Versiones
- **Publicada: V56, versionId `17938ba1-85b0-4197-a954-bfd99bdd23d8`.**
- **Para volver atrás: V55b `c5f92b11-1caf-48ee-8e0b-dfbbd43f5d35`** (`publish_workflow` con ese versionId).

## Qué cambió en V56
Tres nodos Redis del subgrafo de media, que están en el camino de **todos** los mensajes entrantes, pasaron de `onError: stop` (default) a **`onError: continueRegularOutput`**:
- `Marcar Media Reciente` (set)
- `Leer Media Reciente` (get)
- `Limpiar Media Reciente` (delete, terminal)

Motivo: el bug de tipo ya estaba corregido, pero la causa de fondo de que un mensaje quedara sin respuesta era que un nodo **no esencial** (bookkeeping para agrupar media+texto) tenía permiso de abortar la ejecución entera. Con `continueRegularOutput`, si cualquiera de los tres vuelve a fallar, el item sigue hacia el análisis normal. Es coherente con el resto de los nodos de bookkeeping de media (`Guardar/Leer/Cachear Base64`, `Lock Video`), que ya eran `continueRegularOutput`.

## Por qué es seguro
- **No toca el camino feliz:** `onError` solo actúa cuando el nodo falla. Si no falla, el comportamiento es idéntico.
- **El router tolera el dato faltante:** `¿Texto Tras Media?` exige `Number($('Leer Media Reciente').first().json.mediaReciente || 0) > 0`. Si `Leer Media Reciente` falla y pasa el item sin ese dato, la condición da `0 > 0` = falso → el mensaje va a la rama FALSE (`Chequear Bloqueado` → análisis normal), no al dead-end que absorbe captions.
- **No cambia la lógica de detección:** no hay respuestas de Vera que "den distinto"; por eso no hubo que contar divergencias.

## Cómo se probó
- Se bajó la versión publicada (`get_workflow_version` con `17938ba1`): los 3 nodos quedaron en `continueRegularOutput`; el resto del flujo y el código de `analizar_imagen` sin cambios.
- El regex de `numDescargas` se verificó corriendo la función aislada (sin n8n): "500 mil"/"500mil"→500.000, "500K+"→500.000, "10M+"→10.000.000, "1B+"→1e9, "241M"→241.000.000, "1,5M"→1.500.000. (No se tocó el nodo; solo se verificó.)
- No se envió ningún WhatsApp real. Queda por verificar con el próximo mensaje entrante: que no aparezcan ejecuciones en `error` cortadas en esos nodos.

## Pendiente
- V54/V55 quedaron sin un documento de cambio propio; este archivo deja constancia de lo recuperable (su contenido exacto ya no es restaurable desde n8n).
