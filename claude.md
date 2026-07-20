# CLAUDE.md — Zeltra Ads · Guionización

## Qué es esto

Herramienta interna para generar ideas y guiones de anuncios de Meta Ads, 
publicados desde el perfil de marca **@zeltra.ia**. Objetivo único: conseguir 
clínicas estéticas nuevas como clientes de Zeltra (B2B). No tiene nada que 
ver con la marca personal de Benjamín (@benjaromerozl / proyecto "Cerebro de 
Contenido") — comparte la misma base de datos de Supabase por conveniencia, 
pero son proyectos de negocio completamente distintos.

## Stack

- Next.js 16 (App Router, TypeScript, Tailwind)
- Supabase (Postgres) — **la misma instancia que usa "Cerebro de Contenido"**, 
  compartida por decisión explícita del usuario para simplificar 
  administración de cuentas
- Anthropic SDK para generación de ideas y revisión de guiones
- Deploy en Vercel, auto-deploy desde `main`
- Sin autenticación, mobile-friendly, sin loading states pesados

## Regla no negociable de base de datos

**Todas las tablas de este proyecto llevan el prefijo `ads_`** 
(`ads_brief`, `ads_swipe_file`, `ads_ideas`, `ads_guiones`, y cualquier tabla 
nueva que se agregue en el futuro). Esto es porque la base de datos es 
compartida con otro proyecto (Cerebro de Contenido), que tiene sus propias 
tablas sin este prefijo (`brand_brief`, `hooks_bank`, `pilares`, `guiones`, 
etc.).

- Nunca leer, escribir, ni modificar ninguna tabla que no empiece con `ads_`.
- Nunca hacer una migración que afecte tablas sin ese prefijo.
- Si en algún momento hay ambigüedad sobre si una tabla es de este proyecto 
  o del otro, asumir que NO es de este proyecto y no tocarla.

## Contexto de negocio (para generación de contenido)

**PPP:** "Te traemos entre 20-40 pacientes nuevos con nuestro sistema, agenda 
llena en 45 días o no pagan."

**Mecanismo único:** sistema completo "Agenda Viva" — landing pages con 
testeo A/B, CRM propio con seguimiento de cada lead, tracking real de 
conversiones vía Meta Conversions API, proceso de escalamiento del paciente 
en 2-3 visitas partiendo de una consulta diagnóstica paga.

**Reglas fijas para CUALQUIER anuncio generado, sin excepción:**
- Máximo 1:30 de duración.
- Gancho debe funcionar en los primeros 3 segundos.
- CTA **siempre** a landing — nunca WhatsApp, nunca DM, nunca webinar, sin 
  excepción, aunque el swipe file de competencia muestre otras variantes.
- Voz de marca ("nosotros", "nuestro sistema"), nunca primera persona 
  personal, aunque Benjamín o Gonzalo aparezcan en cámara.

**4 formatos válidos** (`ads_ideas.formato`): `camara`, `miro`, `testimonio`, 
`slide`. No inventar formatos nuevos sin que el usuario lo pida 
explícitamente.

**5 ángulos válidos** (`ads_ideas.angulo`): `garantia_directa`, 
`caso_estudio`, `monologo_cliente`, `mito_creencia`, `diagnostico_patron`. No 
inventar ángulos nuevos sin que el usuario lo pida explícitamente.

Para el detalle completo de cada formato/ángulo (sub-variantes, estructura 
interna, ejemplos), ver el documento `Zeltra-Ads-Guionizacion_Estrategia.md` 
y `Zeltra-Ads-Guionizacion_Spec-Tecnico.md` que el usuario tiene por fuera 
del repo — si necesitas ese contexto y no está en el código, pídeselo antes 
de asumir.

## Seguridad de datos

- Nunca reproducir texto literal completo de los anuncios de competencia 
  (Sakamedi, Aristeia, Agencia Óptima Digital) guardados en `ads_swipe_file` 
  — son resúmenes de patrón, no transcripciones, y así deben mantenerse.
- El campo `ads_brief.testimonios` puede estar vacío — nunca inventar 
  testimonios ni datos numéricos de resultados si el campo está vacío.

## Flujo de trabajo

1. `ads_brief` y `ads_swipe_file` son contenido editable por el usuario vía 
   UI (`/brief`, `/swipe-file`) — igual patrón CRUD que Cerebro de Contenido.
2. El usuario genera una tanda de 6 ideas (`/api/generar-ideas`), elige una, 
   escribe su propio guion, y pide revisión (`/api/generar-revision`).
3. La IA nunca escribe el guion completo por el usuario — asesora punto por 
   punto sobre lo que el usuario ya escribió.

## Build

- Commit + push directo a `main` (auto-deploy a Vercel). Build en verde 
  (`npm run build`) antes de cada commit.
- Si algo es ambiguo, usar criterio propio, documentar en 
  `NOTAS_PENDIENTES.md`, y seguir — no bloquear el avance esperando respuesta 
  si el usuario no está disponible.