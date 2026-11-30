# Implementation Plan — Blog local con MDX

## Branch / worktree

Branch name: `feat/003-mdx-local-blog`  
Isolation mode: current checkout branch  
Base: `develop` (= `main` tras fast-forward del 2026-11-06)

## Decisions (Gate 1 approved)

- Content layer: **Velite**
- Path de contenido: **`content/blog/<slug>/index.mdx`** (+ assets al lado)
- Rutas públicas: sin cambio (`/blog`, `/blog/[slug]`)
- Migración: **3 posts publicados** en este feature (decisión del 2026-11-29: el resto queda fuera del sitio y del repo)
- Preview de drafts: **no**
- Demo MDX: **`Callout`** (variantes tip / note / warning) + Mermaid; sin MotionReveal en v1

## Phases

### Phase A — Content layer y esquema

- [x] A1. Agregar `velite` (y deps MDX que pida el setup) con justificación en el PR; scripts `prebuild` / watch para dev.
- [x] A2. Crear `velite.config.ts` con colección `posts`, schema Zod (`title`, `slug`, `date`, `excerpt`, `cover?`, `draft`, `code`/`mdx`).
- [x] A3. Definir layout de archivos `content/blog/**` y actualizar `.gitignore` (trackear `content/`, ignorar output `.velite/` si aplica).
- [x] A4. Crear `lib/blog.ts` (o equivalente) que lea la colección tipada: `getPosts()`, `getPostBySlug()`, filtro de drafts, orden por fecha.

### Phase B — Render MDX y UI del artículo

- [x] B1. Implementar `components/mdx-content.tsx` (o similar) con mapa de componentes base alineado a `article-content`.
- [x] B2. Portar Mermaid a componente usable desde MDX (reutilizar lógica de `mermaid-content.tsx` donde convenga); fallback de código si falla.
- [x] B3. Agregar componente MDX `Callout` (variantes tip / note / warning) alineado al sistema visual.
- [x] B4. Asegurar headings con `id` compatibles con `TableOfContents`, o adaptar el TOC al HTML/MDX resultante.
- [x] B5. Covers locales con `next/image`; documentar convención de paths.

### Phase C — Rutas del blog

- [x] C1. Reescribir `app/blog/page.tsx` para usar `lib/blog` (sin Zenblog); conservar layout y empty state; retirar copy de “desconectado”.
- [x] C2. Reescribir `app/blog/[slug]/page.tsx`: metadata, `generateStaticParams`, render MDX, 404 de drafts/missing.
- [x] C3. Revisar `app/blog/loading.tsx` para que siga coherente (sin depender de fetch remoto).
- [x] C4. Eliminar `lib/zenblog.ts`, `components/zenblog-article.tsx` si quedan sin uso, dependencia `zenblog` y refs a `ZENBLOG_BLOG_ID` en docs de runtime.

### Phase D — Migración de contenido

- [x] D1. Inventariar frontmatter de los posts de `blogs/*/post.md` y normalizar a schema (fechas faltantes, `description`→`excerpt`, covers).
- [x] D2. Convertir cada post a `content/blog/<slug>/index.mdx` + copiar assets necesarios (heroes, diagramas embebidos).
- [x] D3. Ajustar links/imágenes relativas para que resuelvan en el nuevo path.
- [x] D4. Verificar que el índice lista los 3 publicados y que cada slug renderiza.

### Phase E — Docs y validación

- [x] E1. Actualizar `README.md`, `AGENTS.md`, `PRD.md` raíz, `docs/architecture/*`, `docs/functional/*` (Zenblog → MDX local). No borrar docs históricas de `002-*`.
- [x] E2. `pnpm lint` y `pnpm build`.
- [x] E3. Checklist manual: homepage, `/blog`, un post con Mermaid, un post con componente demo, nav móvil, reduced-motion.
- [x] E4. Escribir `TESTING.md` y pasar Gate 3.

## Test plan

- **Automatizado disponible:** `pnpm lint`, `pnpm build` (no hay test runner configurado).
- **Manual:**
  - `/blog` lista posts ordenados; sin posts draft.
  - `/blog/<slug>` de cada migrado: título, fecha, excerpt, cover, cuerpo.
  - Post con Mermaid: SVG o fallback.
  - Post con componente demo: visible y usable con teclado; sin motion si `prefers-reduced-motion`.
  - Slug inexistente → 404.
  - Build falla (o reporta claro) si falta `title`/`slug`/`date` en un MDX.
  - Desktop + móvil: sin overflow horizontal; focus visible en links del índice.

## Rollback notes

- Revertir el merge del feature branch restaura Zenblog.
- Mientras el PR no esté mergeado, `main`/`develop` siguen en Zenblog.
- Si hace falta rollback parcial post-merge: no borrar de inmediato los HTML/export locales en `blogs/` (siguen gitignored como respaldo de autoría).

## Suggested checkpoints (para `incu-way-prepare-pr`)

1. A — Velite + schema + `lib/blog` (sin cambiar rutas aún, o con stub).
2. B+C — Rutas + MDX + limpieza Zenblog.
3. D — Contenido migrado.
4. E — Docs + validación + `TESTING.md`.
