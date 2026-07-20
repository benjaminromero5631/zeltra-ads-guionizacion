# Notas pendientes / decisiones tomadas por criterio propio

## Pendiente de tu parte
- Repo GitHub `zeltra-ads-guionizacion`: avisame cuando exista para hacer el push inicial (ya hay 4 commits locales en `main`).
- Credenciales de Supabase (mismo proyecto que Cerebro de Contenido) y `ANTHROPIC_API_KEY`: pendientes de tu parte en `.env.local` (ver `.env.example`).
- Correr `supabase/migrations/001_init.sql` y `002_seed.sql` contra el proyecto Supabase compartido.
- Deploy en Vercel: pendiente de que conectes el repo (no lo hice yo, requiere tu cuenta de Vercel).

## Decisiones ambiguas resueltas por criterio propio
- **Client-side fetch en vez de Server Actions**: usé componentes cliente con `fetch` a route handlers (`/api/*`) en vez de Server Actions, para mantener consistencia con el patron ya pedido para `/api/generar-ideas` y `/api/generar-revision`.
- **`ads_brief` como fila unica**: la spec no aclara si puede haber mas de un brief. Lo trate como fila unica (toma la mas reciente por `updated_at`, hace upsert por id). Si en el futuro se necesitan multiples briefs (ej. por cliente), habria que rediseñar esto.
- **Historial de guiones**: `ads_guiones` permite multiples guiones por idea, pero la pantalla `/ideas/[id]` solo edita el mas reciente (no hay historial visible en UI). Si se quiere ver el historico de revisiones, falta construirlo.
- **`extractJson` en `/api/generar-ideas`**: Claude puede a veces envolver el JSON en texto o markdown; se extrae el primer bloque `[...]` con regex. Si el modelo devuelve un formato inesperado, la ruta falla con error explicito (no hay reintento automatico).
- **Sin loading states pesados**: se uso "Cargando...", "Generando...", "Revisando..." como texto simple, sin spinners ni skeletons, segun lo pedido.
- **Sin autenticacion**: todas las rutas usan `supabaseAdmin` (service role) directamente, sin RLS ni sesiones, tal como se especifico ("sin autenticacion"). Esto asume que el deploy no sera publico o que el riesgo es aceptado; si se expone publicamente convendria reconsiderar.
- **AGENTS.md**: create-next-app genero un `AGENTS.md` propio ademas de `claude.md`; lo dejé como vino (contenido generico de Next.js), no lo modifiqué.
