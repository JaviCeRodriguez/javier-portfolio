# Integrations

| System | Purpose | Configuration | Code entry point |
|---|---|---|---|
| Velite | Build-time MDX/content compilation | `velite.config.ts`, `content/blog/` | `lib/blog.ts`, `#site/content` |
| Mermaid | Browser-side diagram rendering | Package integration | `components/mermaid-diagram.tsx` |
| Vercel Analytics | Client-side site analytics | Package integration; no repo-level environment config found | `app/layout.tsx` |
| GA4 | Engagement tracking | `@next/third-parties` / gtag | `components/portfolio-analytics.tsx`, `lib/analytics.ts` |

## Content pipeline

`pnpm content` / `predev` / `prebuild` run Velite, which validates frontmatter with Zod,
compiles MDX and copies linked assets under `public/static/`. The app imports the
generated collection from `#site/content` (`.velite`).

## Failure handling

Invalid frontmatter or MDX fails the Velite/build step. A non-existent or draft slug
returns `null` from `getPostBySlug` and invokes the app's not-found route. An empty
published collection shows the intentional empty state on `/blog`.
(sources: `lib/blog.ts`, `app/blog/page.tsx`, `app/blog/[slug]/page.tsx`)
