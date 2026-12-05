<!-- Movido tal cual desde CLAUDE.md (líneas 175-190) el 02/12/2026. Seguridad (DevSecOps). -->

## Seguridad (DevSecOps)
- **Staging local para análisis de seguridad (`scripts/staging/`, 27/10):** copia de la web igual a producción en Docker, para correrle ZAP, Nuclei, Nikto o Shannon **sin tocar el sitio real**. `docker compose -f scripts/staging/docker-compose.yml up --build` levanta la web (localhost:8080), un Redis propio vacío y una "Vera falsa" (`n8n-falso.mjs`, no toca WhatsApp/Gemini/MP); claves de mentira. `servidor.mjs` imita a Vercel (reescrituras y encabezados de `vercel.json`, oculta `/scripts /app /docs /extension`). Guía y herramientas en `scripts/staging/LEEME.md`. Pedido de Germán, también para practicar (arranca en ciber en diciembre). Nunca correr esas herramientas contra producción ni contra n8n/Evolution.
- **Nunca** commitear exportaciones de n8n ni claves. Los JSON del flujo tienen claves de API en vivo; el control `scripts/seguridad/revisar.mjs` lo bloquea.
- **Antes de pedir merge,** `seguridad.yml` tiene que estar en verde:
  - gitleaks (binario fijo con SHA-256);
  - controles propios;
  - guías y bloque de la portada iguales a su fuente;
  - `npm audit`.
- **Páginas estáticas nuevas:** sin JavaScript ejecutable, CSP estricta en `vercel.json` y escapar todo el texto.
- **Pendiente recomendado:** rotar las claves de Mercado Pago, Meta y Evolution, que circularon en archivos JSON.
- **Incidente de Railway (21/10):** Railway avisó que el espacio "Staff IA" tiene variables con el patrón que buscó el atacante (claves de IA y de la nube); no sabe si se descifraron y pide rotar todo lo cargado antes del 21/10. n8n sin señales raras al 23/10 (no hay flujos nuevos ni ejecuciones extrañas). Hecho el 23/10:
  - acciones de GitHub fijadas a un commit y control nuevo en `revisar.mjs` que bloquea las que no lo estén;
  - 25 flujos viejos inactivos de n8n archivados (tenían claves viejas en "Config Secretos"; se restauran desde n8n si hace falta).
  Falta, del lado de Germán: rotar las claves (orden y pasos en el mensaje del 23/10), sacar de "Config Secretos" las claves nuevas y cargarlas como credenciales de n8n, cortar el acceso público a Postgres y Redis en Railway si no hace falta, y revisar los accesos de GitHub.
- **Commits y PRs:** no incluir identificadores de modelo. Flujo de trabajo: rama `claude/web-improvements-cyber-app-kq7rww` → PR → esperar `seguridad.yml` → merge.
