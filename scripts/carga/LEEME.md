# Prueba de carga del asistente (fuera de producción)

Objetivo (pedido de Germán, 09/12/2026): saber hasta cuántas consultas aguanta Vera, sin tocar producción.

## Regla de oro
`carga.mjs` **se niega a correr** contra www.cybermobile.com.ar, Railway, Vercel, Evolution, WhatsApp/Meta, Google, VirusTotal o Mercado Pago, aunque se lo fuerce. Solo acepta localhost, redes privadas o un host de prueba propio habilitado con `CARGA_PERMITIDOS=host`. Nunca apuntarla a n8n ni a Evolution de Railway: son producción y comparten recursos con los clientes.

## Qué mide
Sube usuarios simultáneos por etapas (por defecto 5, 10, 25, 50, 100, 200) y, en cada una, informa consultas por segundo, latencia p50, p95, p99 y máxima, y errores. Se frena sola si los errores pasan el 20% o el p95 pasa 60 s.

## Tres niveles
| Nivel | Qué prueba | Costo | Estado |
|---|---|---|---|
| 1. Modelo local | La capa web (función de Vercel + Redis) con un "n8n falso" que imita demora y límite de concurrencia | $0 | **Hecho el 09/12** (resultados abajo) |
| 2. Motor aislado | Una copia del flujo de Vera en un n8n separado, con WhatsApp, Gemini y VirusTotal simulados | $0 | Falta: copia aislada del flujo (no se commitea; trae claves) |
| 3. Real aislado | La misma copia con Gemini y VirusTotal reales y tope de gasto | Estimado US$10 por cada 1.000 consultas (provisorio, US$0,01 por consulta) | Falta: tu OK al gasto y una clave de prueba con tope |

**Limitación importante:** el camino de WhatsApp (Evolution → n8n → IA) no pasa por Vercel. Los niveles 2 y 3 son los que miden el cuello de botella real (n8n, IA, cuota de VirusTotal). El nivel 1 solo valida el instrumento y la capa web.

## Cómo correr el nivel 1
```bash
# 1) Redis y n8n falso con demora y cola (valores SUPUESTOS: 6 s ± 3 s, 30 consultas a la vez)
redis-server --port 6390 --save "" --appendonly no --daemonize yes
PORT=5699 LATENCIA_MS=6000 JITTER_MS=3000 CONCURRENCIA_MAX=30 node scripts/staging/n8n-falso.mjs &
# 2) Web de staging (copia con dependencias en otra carpeta; ver scripts/staging/LEEME.md)
CM_RAIZ=<copia> PORT=8080 REDIS_URL=redis://localhost:6390 N8N_WEB_URL=http://localhost:5699/webhook/staging \
  N8N_SHARED_SECRET=staging-no-es-secreto-no-es-secreto-staging AGENTE_COOKIE_INSEGURA=1 \
  AGENTE_ORIGEN_LOCAL=http://localhost:8080 node scripts/staging/servidor.mjs &
# 3) Prueba
AGENTE_ORIGEN_LOCAL=http://localhost:8080 node scripts/carga/carga.mjs --url http://localhost:8080 --etapas 5,10,25,50,100,200 --duracion 30 --salida resultado.json
```
Nota: `api/_lib/agente.js` exige `https://` para el motor; en la copia de prueba se relajó solo para localhost. El repositorio no cambió.

## Resultado del nivel 1 (modelo, 09/12/2026)
Demora simulada 6 s ± 3 s y 30 consultas procesadas a la vez. **No es una medición de Vera real.**
| Usuarios simultáneos | Consultas/s | p50 | p95 | Errores |
|---|---|---|---|---|
| 5 | 0,9 | 6,0 s | 8,8 s | 0% |
| 10 | 1,9 | 6,0 s | 8,7 s | 0% |
| 25 | 4,6 | 6,0 s | 8,6 s | 0% |
| 50 | 6,6 | 9,1 s | 12,7 s | 0% |
| 100 | 7,8 | 18,6 s | 23,4 s | 0% |
| 200 | 11,4 | 36,0 s | 41,9 s | 0% |

Lectura: la capa web y Redis no fueron el límite hasta 200 usuarios simultáneos; la latencia creció solo por la cola del motor simulado (se satura cerca de 5 a 8 consultas por segundo con esos parámetros). Con 250 cupos se esperan unas 250 consultas **por mes** (≈ 8 por día): la capacidad no es el riesgo para ese volumen; el riesgo son los picos si se avisa a todos a la vez.

## Para el nivel 2 y 3
1. Exportar el flujo `fFoGJZEQRy0g6Dt1` y el del agente web a un n8n propio y aislado (local o un Railway de prueba). **Nunca commitear la exportación** (trae claves; regla de seguridad).
2. Reemplazar los nodos de envío a WhatsApp y de Mercado Pago por nodos que no hagan nada.
3. Nivel 2: Gemini y VirusTotal simulados. Nivel 3: claves de prueba con tope de gasto y consultas a dominios de prueba (no sobrecargar VirusTotal ni la cuota de producción).
4. Correr `carga.mjs` por etapas y registrar: p50/p95, errores, y qué componente se satura primero.
