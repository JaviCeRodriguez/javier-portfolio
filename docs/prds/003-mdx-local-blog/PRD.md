# PRD — Blog local con MDX

## Status

In Progress

## Problem

El blog del portfolio depende de Zenblog (API + HTML remoto). Eso limita insertar componentes React, animaciones y bloques interactivos dentro de los artículos, y obliga a mantener un pipeline CMS separado del repo. Ya existen borradores locales en `blogs/*/post.md` (hoy gitignored), con frontmatter inconsistente, listos para convertirse en la fuente de verdad.

## Goals

- Publicar el blog desde archivos MDX versionados en el repositorio.
- Permitir componentes React (y animaciones controladas) dentro de los posts sin depender de HTML sanitizado remoto.
- Conservar las rutas públicas `/blog` y `/blog/[slug]`, el look & feel actual y los estados vacíos/error intencionales.
- Migrar el contenido de los posts locales publicados a un esquema de frontmatter único y tipado.
- Eliminar la dependencia runtime de Zenblog (`zenblog`, `ZENBLOG_BLOG_ID`) una vez que el índice y los artículos lean solo contenido local.

## Non-goals

- Rediseñar el blog, la navegación o los anclas del homepage.
- Construir un CMS admin, auth de edición o preview remoto tipo draft preview de Zenblog/Notion.
- Adoptar el UI kit completo de Fumadocs (TOC, callouts, docs chrome); se reutiliza el sistema visual del portfolio.
- Reescribir el contenido editorial de los posts (salvo normalización de frontmatter, rutas de imágenes y extensión `.mdx`).
- Resolver en este PRD el backlog de vulnerabilidades Dependabot del repo (fuera de alcance).

## User stories

- Como visitante, quiero leer los mismos artículos en `/blog` y `/blog/[slug]` sin notar un cambio de CMS.
- Como autor, quiero escribir posts en MDX en el repo e incluir componentes React cuando haga falta.
- Como mantenedor, quiero que un frontmatter inválido falle en build y no llegue a producción.
- Como lector técnico, quiero seguir viendo diagramas Mermaid y tipografía editorial coherente con el sitio.

## Functional requirements

1. La fuente de verdad de posts publicados debe ser una colección local de archivos `.mdx` versionados en git (propuesta: `content/blog/**/*.mdx`), no Zenblog.
2. Cada post debe declarar frontmatter tipado y validado en build con al menos: `title`, `slug`, `date` (ISO), `excerpt` (o `description` mapeado a excerpt), `cover` opcional (ruta local o URL), `draft` opcional (default `false`).
3. `/blog` debe listar solo posts con `draft: false`, ordenados por `date` descendente, mostrando título, excerpt, fecha y cover cuando exista.
4. `/blog/[slug]` debe renderizar el MDX del post, metadata Open Graph/Twitter, portada local con `next/image` cuando el asset sea del repo, y `404` si el slug no existe o es draft.
5. El runtime MDX debe exponer un mapa de componentes compartidos (tipografía/base del artículo + al menos un componente de demostración, p. ej. callout o bloque animado con `prefers-reduced-motion`).
6. Los bloques Mermaid deben seguir funcionando (vía componente MDX o el pipeline actual adaptado), con fallback legible si el diagrama falla.
7. Solo los posts publicados (3) bajo `blogs/*/post.md` deben migrarse a la colección versionada (contenido + assets de portada/diagramas necesarios para publicar).
8. Debe eliminarse el cliente `lib/zenblog.ts` y la dependencia `zenblog` del runtime del blog; actualizar README/AGENTS/docs de arquitectura/funcional para reflejar MDX local.
9. Los estados de índice vacío deben permanecer; el estado “desconectado de Zenblog” se reemplaza por un vacío real o por fallo de build ante contenido inválido (no hay API remota que “se caiga” en runtime).
10. `generateStaticParams` debe basarse en la colección local.

## Non-functional requirements

- Preferir Server Components; el boundary cliente solo para animación/Mermaid/interactividad.
- Accesibilidad: foco visible, alt en covers, `prefers-reduced-motion` en animaciones MDX.
- Copy de UI en `es-AR`; no inventar métricas ni empleadores en el contenido migrado.
- `pnpm lint` y `pnpm build` deben pasar.
- No exponer secretos; `ZENBLOG_BLOG_ID` deja de ser requerido para el blog.
- Evitar desborde horizontal en artículos y diagramas (móvil y desktop).

## Data model changes

Proyección de post (reemplaza el modelo Zenblog):

| Campo | Tipo | Notas |
|-------|------|--------|
| `title` | string | requerido |
| `slug` | string | requerido, único, = segmento de URL |
| `date` | string ISO date | requerido para orden y `<time>` |
| `excerpt` | string | requerido en listado; acepta alias `description` en migración |
| `cover` | string? | path relativo al post o bajo `public/` |
| `draft` | boolean | default `false`; drafts fuera del índice y de params públicos |
| `body` / MDX | compiled | contenido renderizable con mapa de componentes |

No hay persistencia en base de datos.

## UI/UX notes

- Mantener layout actual del índice (lista tipográfica, covers, fechas mono) y del artículo (header, cover, `article-content`, TOC existente si sigue aplicando).
- Las imágenes dejan de ser remote-first de Zenblog: preferir assets locales con `next/image`.
- Componentes especiales en MDX deben verse nativos al sistema (neutros cálidos, acento naranja, radios medios; sin pills ni segunda paleta).

## Recommended approach (discovery)

**Stack propuesto: Velite + MDX** sobre Next.js 16 App Router.

| Opción | Pros | Contras | Decisión |
|--------|------|---------|----------|
| **Velite** | Ligero, Zod, prebuild compatible con Turbopack, MDX + mapa de componentes, sin acoplar UI de docs | Runtime MDX vía string compilado (patrón conocido) | **Elegida** |
| fumadocs-mdx | Colecciones tipadas, TOC built-in, RSC MDX | Empuja ecosistema Fumadocs; más peso del necesario para un portfolio | Descartada para este alcance |
| `@next/mdx` solo | Oficial | Sin colecciones/frontmatter tipado de serie; peor DX para índice | Insuficiente solo |
| next-mdx-remote | Histórico para MDX remoto | Repo archivado / sin soporte | No usar |
| Contentlayer | Tipado clásico | Mantenimiento irregular vs React 19 / Next 16 | No usar |

Contenido fuente actual (local, **gitignored** en `/blogs/`):

1. `agentes-ways-ciencia-de-datos`
2. `ai-engineering-introduction`
3. `aprender-programacion-con-ia-sin-dejar-de-pensar`
4. `apuntes-ia-para-estudiar-programacion`
5. `elegir-tecnologia-cuando-programamos-con-agentes`
6. `importancia-de-hacer-networking`
7. `ways-del-agente-suelto-al-proceso-compartido`

La migración debe **versionar** el contenido publicado (dejar de depender de una carpeta ignorada) y unificar aliases (`description`→`excerpt`, `cover`/`cover_image`, fechas faltantes).

## Open questions

Resueltas (2026-11-07):

1. **Velite** confirmado como content layer.
2. Contenido en **`content/blog/`**; las rutas públicas siguen siendo `/blog` y `/blog/[slug]`.
3. Migración de **3 posts publicados** en este feature (ver decisión del 2026-11-29 abajo).
4. **Sin** ruta de preview de drafts en v1 (`draft: true` queda fuera de índice y de params públicos).
5. Componente demo en v1: **`Callout`** (tip / nota / warning). Es lo que más se reutiliza en posts técnicos; una animación tipo reveal queda para un follow-up si hace falta.

## Conflicts / dependencies

- Depende / supersede parcialmente `docs/prds/002-zenblog-mermaid-poc` (Zenblog deja de ser la fuente; Mermaid se re-homologa en MDX).
- `/blogs/` está en `.gitignore`: sin mover/trackear contenido, el blog no es reproducible en CI ni en otro clone.
- Frontmatter inconsistente entre posts; el schema Zod es parte del alcance.
- La TOC actual (`components/table-of-contents.tsx`) asume headings en el DOM; hay que verificar que el MDX emita `id` en headings o adaptar el extractor.
