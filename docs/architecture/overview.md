# Architecture overview — Javier Rodriguez Portfolio

## What it is

Next.js site that presents Javier Rodriguez's profile, skills, experience and contact links, and publishes technical articles from local MDX. The home route composes the portfolio sections; `/blog` and `/blog/[slug]` provide the content experience.

## Tech stack

| Concern | Choice | Evidence |
|---|---|---|
| Language | TypeScript in strict mode | `tsconfig.json` |
| Web framework | Next.js 16, App Router, React 19 | `package.json`, `app/` |
| Styling | Tailwind CSS v4 and global CSS tokens | `package.json`, `app/globals.css` |
| Content source | Velite + local MDX | `velite.config.ts`, `content/blog/`, `lib/blog.ts` |
| Diagram enhancement | Mermaid | `components/mermaid-diagram.tsx` |
| Analytics | Vercel Analytics / GA4 | `app/layout.tsx`, `components/portfolio-analytics.tsx` |
| Package manager | pnpm | `pnpm-lock.yaml` |

## High-level architecture

The app is a single Next.js application. Blog routes read a build-time Velite collection. MDX is rendered with a shared component map; Mermaid runs in a small client island.

```mermaid
flowchart LR
  Visitor[Visitante] --> Site[Next.js portfolio]
  Site --> Home[Inicio]
  Site --> Blog[Blog]
  Blog --> Content[content/blog MDX]
  Blog --> Mermaid[Mermaid en cliente]
  Site --> Analytics[Analytics]
```

## Module map

| Module | Responsibility | Key path | Talks to |
|---|---|---|---|
| Root shell | Fonts, global styles, site metadata, skip link and analytics | `app/layout.tsx` | All routes, analytics |
| Portfolio | Composes profile sections | `app/page.tsx`, `components/` | Navigation and static assets |
| Navigation | Main and mobile navigation | `components/navigation.tsx` | App Router client hooks |
| Blog routes | Lists posts and renders an article | `app/blog/` | `lib/blog.ts`, MDX renderer |
| Content layer | Validates and compiles MDX | `velite.config.ts`, `content/blog/` | `.velite`, `public/static/` |
