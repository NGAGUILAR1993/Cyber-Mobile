# Propuesta viernes 04/12 · "Esta llamada duró 2 horas"

**Estado:** PROPUESTA para aprobar. Solo preview (regla 12): `scripts/redes/propuestas/2026-12-04/preview.jpg` (3 cuadros de 1080x1920; fuente `p.html` + `shot.mjs`). No se anima, no se publica y no se manda nada sin el OK de Germán. Falta la respuesta real de Vera (regla 15).

## La noticia (real, de esta semana)
El 03/12 el Ministerio Público Fiscal alertó por 3 jubiladas que entregaron en total US$33.000 (8.000, 10.000 y 15.000) a falsos empleados de ANSES. A una la llamaron al teléfono fijo para "actualizar la fe de vida" y le ofrecieron ayudarla a cambiar dólares. La llamada duró **unas dos horas**: le sacaron cuánto tenía guardado y hasta la numeración de los billetes. Horas después, un hombre de unos 60 años, de traje y presentado como "contador", pasó a buscar la bolsa con US$8.000. Según el MPF, alargan la llamada a propósito para que la víctima no pueda consultarlo con la familia ni por los canales oficiales.
Fuentes: La Nación (03/12), Perfil, La Gaceta, Río Negro, Canal 26 y Radio Mitre. ANSES: sus únicos canales son la línea gratuita 130, Mi ANSES y la Atención Virtual (anses.gob.ar).

## Concepto
El arma del estafador es **el tiempo**. Lo que hay que mostrar no es una pantalla falsa: es un reloj de llamada que llega a 2 horas. El giro es el contraste: **ellos necesitan 2 horas para que no le preguntes a nadie; a vos te alcanza un mensaje.** Le contamos el caso a Vera (chat real) y cerramos con una entrega pensada como objeto físico: **un cartel para imprimir y pegar al lado del teléfono fijo de tus viejos.** Hasta ahora no hicimos nada para imprimir: es la pieza que un nieto le manda a su vieja y la tía imprime.

Por qué no repite: no usa notificaciones ni el sello "NO ERA [MARCA]" (Andreani, 01/12), ni el radar, la comparación con otras IA, el antes y después o el "¿estafa o real?". El protagonista es nuevo (el jubilado con teléfono fijo, sin link de por medio) y también la entrega (un cartel para imprimir, no una placa de señales). ANSES no salió en los últimos 45 días (estaba guardada desde el 01/12 en IDEAS.md).

## Gancho del segundo 0
- Desde el cuadro 0: reloj de llamada gigante en amarillo que corre de 1:59:50 a 2:00:00, la llamada recreada "“ANSES” · Teléfono fijo" y el texto **"ESTA LLAMADA DURÓ 2 HORAS."**
- A los 3,0 s cae el sello rojo **"Y LE COSTÓ US$8.000 A UNA JUBILADA."**
- `hookscore.py`: **63,4 (OK)**. Descartados: "2 horas al teléfono con ANSES. No era ANSES…" 60,8 (repite la fórmula de Andreani) · "…te tocan el timbre y se llevan tus US$8.000" 53,8 · "La llamada más cara del año…" 40,8 · "Te llaman de ANSES por la fe de vida…" 32,4.

## Guion por segundos (30 s, sin música)
| Tiempo | Pantalla | Texto a leer | Tiempo en pantalla |
|---|---|---|---|
| 0,0 – 3,0 | Negro. Reloj gigante que corre (1:59:50 → 2:00:00) y la llamada recreada "“ANSES”". Subrayado amarillo a mano | **ESTA LLAMADA DURÓ 2 HORAS.** | 6,0 s (sigue con el sello) |
| 3,0 – 6,0 | Golpe del sello rojo. El reloj llega a 2:00:00 y se congela | **Y LE COSTÓ US$8.000 A UNA JUBILADA.** | 3,0 s |
| 6,0 – 6,6 | Barrido crema de abajo hacia arriba, entra la mano con el celular | — | 0,6 s |
| 6,6 – 9,6 | Título que entra en dos golpes | **ELLOS NECESITAN 2 HORAS. / VOS, UN MENSAJE.** | 3,0 s (queda arriba) |
| 9,6 – 14,1 | **CAPTURA REAL** del mensaje de Germán, con zoom lento y resaltador sobre "fe de vida", "cambiarles los dólares" y "pasó un contador a buscarlos" | El mensaje | 4,5 s |
| 14,1 – 14,7 | Paneo hasta la respuesta | — | 0,6 s |
| 14,7 – 20,7 | **RESPUESTA REAL DE VERA** (recortes de la captura), con círculo y subrayado a mano en la frase clave que dé Vera | Rótulo "LA RESPUESTA REAL DE VERA" | 6,0 s |
| 20,7 – 21,3 | Franja de color del semáforo que dé Vera, a pantalla completa | — | 0,6 s |
| 21,3 – 23,8 | Recorte textual de la primera línea de Vera (la del semáforo), en grande, con el rótulo "VERA, TEXTUAL:" | Primera línea de Vera | 2,5 s |
| 23,8 – 24,4 | Una hoja que cae y se pega con dos cintas sobre fondo rojo | — | 0,6 s |
| 24,4 – 30,0 | **EL CARTEL** (cuadro 3): "IMPRIMILO Y PEGALO AL LADO DEL FIJO DE TUS VIEJOS" → "SI TE LLAMAN “DE ANSES”: CORTÁ." → 3 renglones que entran en 24,4 / 25,0 / 25,6 → "LLAMÁ VOS AL 130. ES GRATIS." en 26,2 | Cartel completo | Título 5,6 s · renglón 3: 4,4 s · cierre: 3,8 s |

Control de legibilidad: el mensaje queda 4,5 s, la respuesta 6 s, cada placa 2,5 s o más y cada transición 0,6 s. Si la respuesta real de Vera es larga, se recorta a 2 o 3 frases textuales: no se acelera nada. Todo lo que hay que leer queda entre y=140 y y=1480, así que el mismo archivo sirve para IG y TikTok.

## La entrega (para guardar, imprimir y mandar)
Además del reel va el **cartel en A4** (PDF + imagen 1080x1350) para el canal de WhatsApp, los estados y la historia, con el texto "Imprimilo y pegalo al lado del teléfono". Es la pieza que apunta a romper el 0 de compartidos y guardados: tiene una acción concreta y física, y un destinatario claro (tus viejos o tus abuelos).
Texto del cartel: SI TE LLAMAN "DE ANSES": CORTÁ. ES ESTAFA SI: 1. Te piden claves o códigos. 2. Te preguntan por la plata de tu casa. 3. Te dicen que pasa alguien a buscarla. LLAMÁ VOS AL 130. ES GRATIS. (Todo sale de la alerta del MPF y de los canales oficiales de ANSES.)

## Para Germán (regla 15): texto exacto para mandarle a Vera desde su WhatsApp
> Mirá lo que les pasó a 3 jubiladas: las llamaron al fijo de "ANSES" para actualizar la fe de vida, les ofrecieron cambiarles los dólares que tenían guardados y después pasó un "contador" a buscarlos. ¿Es estafa? ¿Qué le digo a mi abuela si la llaman?

No hay datos del estafador para tapar: fue una llamada a un fijo y la nota no publica el número. Después hay que devolver la captura completa de la respuesta, con la tarjeta si la manda. Esa captura sale tal cual en el cuadro 2.

## Transparencia
- La llamada y el reloj llevan el rótulo "PANTALLA RECREADA". ANSES aparece solo como texto, sin logo.
- El chat se presenta como "Caso de la noticia contado a Vera": no se dice que le pasó a la abuela de nadie.
- La mano del celular es la foto estándar aprobada el 15/11 (solo una mano, sin cara). No hay personas generadas con IA.

## Audio (lo elige Germán al publicar; el reel sale sin música)
Tres estilos para buscar en la biblioteca de IG o TikTok:
1. **Un tic-tac o cuenta regresiva en tendencia** (los audios de "reloj" o de suspenso con tic que se usan para los reels de "esperá al final"). El tic acompaña al reloj del gancho.
2. **Un audio dramático de piano o cuerdas en tendencia** (de los que se usan para historias reales o storytimes), para el tono serio del caso.
3. **Un beat tenso de phonk o trap lento en tendencia**, con el golpe sobre el sello del segundo 3.

## Texto de Instagram
```
Esta llamada duró 2 horas. Y le costó US$8.000 a una jubilada.

La llamaron al fijo "de ANSES" para actualizar la fe de vida y le ofrecieron ayudarla a cambiar sus dólares. No le cortaron en dos horas: así le sacaron cuánto tenía guardado. Esa misma tarde pasó un "contador" a buscar la plata.

Fueron 3 casos y US$33.000 en total. Lo alertó el Ministerio Público Fiscal esta semana.

La llamada larga no es un descuido, es la trampa: mientras estás al teléfono no le podés preguntar a nadie.

Ellos necesitan 2 horas. A vos te alcanza un mensaje. Le contamos el caso a Vera y esto respondió.

Al final está el cartel: imprimilo y pegalo al lado del teléfono de tus viejos.

#estafas #anses #jubilados
```

## Texto de TikTok (con palabras que se buscan)
```
Estafa ANSES jubilados: llamada al teléfono fijo por la fe de vida y el cambio de dólares. 2 horas al teléfono y después pasa un "contador" a buscar la plata. Así funciona la estafa en Argentina esta semana. Qué hacer: cortar y llamar al 130 de ANSES. Cartel para imprimir al final. Link en el perfil · 7 días gratis
#anses #estafa #jubilados #argentina #fedevida
```

## Por qué va a rendir
- **Repite lo que funcionó** (GTA 6 y Andreani): es la noticia de esta semana, con una marca que todo el país conoce (ANSES, en la semana del aguinaldo y el bono de fin de año) y el chat real de Vera.
- **Gancho en el cuadro 0:** un número que se mueve y un dato que da bronca. No hay logo ni presentación.
- **Entrega para compartir:** el cartel le habla al nieto ("tus viejos"). El que lo ve no es la víctima, es quien se lo manda a la víctima. Ataca el 0 de compartidos y guardados.
- **Público nuevo:** familias con abuelos que tienen fijo. Es el público que paga el Pack Padres ($12.000).
- **Embudo:** alcance y confianza, con un empujón suave a la venta (Pack Padres en la respuesta a los comentarios). Se mide con el alcance a no seguidores, los compartidos y guardados (meta: más de 0, con el objetivo de llegar a 10) y los clics de `/vera?o=ig` y `/vera?o=tiktok` a las 48 h.
