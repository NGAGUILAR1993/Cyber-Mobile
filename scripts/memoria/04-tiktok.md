<!-- Movido tal cual desde CLAUDE.md (líneas 128-135) el 02/12/2026. TikTok. -->

## TikTok
- Guía completa en `scripts/redes/TIKTOK.md`: perfil, público, estilo, series y frecuencia (lunes, miércoles y viernes 20:00).
- CTA propio: "Link en el perfil · 7 días gratis" (en TikTok no hay ManyChat). Link del perfil: `/vera?o=tiktok`.
- **Automático (APAGADO desde el 30/10/2026, verificado el 08/12 con `list_triggers`: `trig_01TsfWL4KwNAGocaDwgxqkw4` en `enabled:false`, último disparo 28/10; los TikTok desde entonces salen solo a pedido, por eso "11 días sin publicar" no es una falla del flujo):** tarea programada "TikTok automático" (lun, mié y vie 18:10 AR) → `scripts/tiktok/generar.mjs` (serie "¿Estafa o real?", episodios en `scripts/tiktok/episodios.json`) → web → TikTok. Germán solo confirma el formulario: TikTok no deja publicar sin su aprobación.
- Se publica con el conector de Higgsfield (cuenta conectada el 15/10). El dueño confirma en el formulario.
  - El sandbox no llega a `upload.higgsfield.ai`. Por eso el video se sube primero al repo (`redes/<fecha>/<nombre>/`) y, después del merge, se importa desde la web con `media_import_url` (usar `?v=N` si dio 404 antes del deploy).
  - El link de Higgsfield es `https://d2ol7oe51mr4n9.cloudfront.net/user_3Hhk6wBXukaieqWmzGUm4XH7K22/<media_id>.mp4`. Después se llama a `tiktok_prepare_publish`.
