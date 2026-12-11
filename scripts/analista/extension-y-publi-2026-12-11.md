# Extensión de Chrome y publicidad: lectura de las capturas del 08/12 (informe del 11/12/2026)

Fuente: 3 capturas del panel de la Chrome Web Store que pasó Germán (período 10/11 al 08/12) + n8n (Agente Web `0aS6mTcVuymtAtmp`, consultado el 11/12). Todo lo demás es inferencia y está marcado.

## Qué dicen los números
| Dato | Valor | Lectura |
|---|---|---|
| Instalaciones | 749 (+161% vs. período anterior) | Último dato anterior: 742 al 27/11. En 11 días sumaron 7. |
| Región de las instalaciones | Rumania 93% (~700), EE.UU. y Finlandia muy pocas | Inferencia: tráfico no orgánico (instalaciones masivas desde un solo país que no es mercado de Vera). No es gente que use Vera. |
| Usuarios semanales | 3 (EE.UU. 56%, Argentina 44%) | Con 3 usuarios no hay forma de que 749 instalaciones sean personas reales usando la extensión. Probable: Germán, pruebas y algún tercero. |
| Versiones activas | 1.4.1 (mayoría) y 1.1.0 (unos pocos, hasta ~22/11) | La 1.4.1 (cobro internacional con Polar) ya está en la tienda y la mayoría actualizó. |
| Habilitada / inhabilitada | ~70% habilitada, ~30% inhabilitada | Dato de pocos usuarios: no concluyente. |
| Consultas reales desde la extensión (n8n, Agente Web) | **0 ejecuciones desde el 10/11** | La extensión no produjo ni una consulta de analizar algo. Con la web agente pasa lo mismo. |

## Conclusión
1. La extensión **no trae clientes hoy**: 0 consultas, 3 usuarios semanales, instalaciones inflables por un solo país. No gastar plata en publicidad pagada para la extensión mientras no haya consultas reales.
2. Las 749 instalaciones **no se pueden mostrar como tracción** (ni en la ficha ni a prensa ni a empresas): un comprador que mire la ficha ve Rumania 93%. Mostrar solo datos verificados (consultas reales).
3. El objetivo vigente (100 clientes pagos = contratos de empresa al 31/12) se mueve por la vía B2B (20 mails del 10/12, 30 del 04/12, Aviabue), no por la extensión.

## Qué cambié / qué propongo (sin gastar y sin tocar la tienda)
- Cambio en el repo: este informe y la nota en la memoria (`scripts/memoria/05-extension-chrome.md`). No toqué código de la extensión: con 0 consultas no hay un problema de producto que corregir con estos datos, y subir una versión nueva reinicia la revisión de la tienda.
- Propuesta 1 (costo 0): en la ficha de la tienda, abrir con el caso de uso concreto ("¿Es estafa este link? Pegalo y mirá el semáforo") y la prueba sin registro, en lugar de una lista de funciones. Lo preparo si me decís que sí; la subida a la tienda la hacés vos.
- Propuesta 2 (costo 0): medir de verdad. El `Agente Web` ya recibe `canal: "extension"`; falta mirar cada semana `consultas con canal extension` y descartar las instalaciones de Rumania como métrica.
- Propuesta 3 (costo 0): no responder a las ofertas de "promoción paga" de agencias de la tienda (ya había dos del 25 y 26/10); este patrón puede estar relacionado con las instalaciones masivas.
- Publicidad paga (Meta/Google/TikTok): no tengo acceso para lanzar ni cambiar anuncios, y los datos no justifican gasto. Si Germán quiere probar de todos modos, una prueba mínima solo tiene sentido hacia la web `/agente` (sin instalación), con tope diario bajo, un único mensaje ("pegá el link dudoso") y medición por `/vera?o=<origen>`.

## Qué necesito de Germán
- Decidir si quiere que prepare el texto nuevo de la ficha de la tienda (Propuesta 1).
- Si hay publicidad activa hoy, pasar la captura del gestor (alcance, clics, gasto) para analizarla: no la pude ver.
