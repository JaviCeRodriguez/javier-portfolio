# Repository guide for agents

## Project overview

This is Javier Rodriguez's personal portfolio, built with Next.js 16 and the App Router. The homepage presents his profile, skills, work history, and contact details. The `/blog` routes read published MDX from the local Velite collection.

## Stack

- Next.js 16 with React 19 and TypeScript
- Tailwind CSS v4 through `@tailwindcss/postcss`
- App Router and Server Components by default
- Velite + local MDX for blog content
- Vercel Analytics / GA4
- pnpm is the canonical package manager (`pnpm-lock.yaml` is committed)

## Important paths

- `app/layout.tsx`: root metadata, fonts, global shell
- `app/page.tsx`: homepage composition
- `app/globals.css`: design tokens and global utilities
- `app/blog/`: blog index, article routes, and loading state
- `components/`: portfolio sections and shared navigation
- `components/mdx-content.tsx`: MDX runtime and shared component map
- `components/mdx-callout.tsx`: Callout used inside posts
- `components/mermaid-diagram.tsx`: client-side Mermaid rendering
- `content/blog/`: versioned MDX posts and assets
- `lib/blog.ts`: typed access to the Velite collection
- `velite.config.ts`: content schema and output
- `public/`: static imagery and icons (Velite also writes `public/static/`)

## Working conventions

- Preserve existing public routes, navigation labels, and homepage anchor IDs unless the task explicitly changes information architecture.
- Prefer Server Components. Add `"use client"` only for hooks, browser APIs, or event handlers, and keep the client boundary as small as possible.
- Keep the visual system centralized in `app/globals.css`. Use the existing warm neutral palette, one orange accent, Manrope, and IBM Plex Mono.
- Maintain the current radius rule: medium rounded interactive controls and soft media containers. Do not introduce pill buttons or unrelated color accents.
- Use semantic HTML, visible keyboard focus, descriptive alt text, and reduced-motion fallbacks.
- Use `next/image` for local and Velite-processed covers under `/static/`.
- Do not add a dependency until confirming the capability is not already available in `package.json`.
- Do not log credentials or environment values.
- Keep user-facing portfolio copy in Argentine Spanish (`es-AR`) unless a task explicitly requests another locale.
- Avoid placeholder copy and invented employers, projects, outcomes, or metrics.

## Blog content

Published posts live in `content/blog/<slug>/index.mdx`. Required frontmatter: `title`, `slug`, `date`, `excerpt`; optional `cover`, `draft`. Run `pnpm content` (also hooked as `predev` / `prebuild`) so `.velite` exists before typechecking the blog helpers. The blog index keeps an intentional empty state when no published posts exist. `/blogs/` is an ignored authoring scratchpad, not the runtime source.

## Commands

```bash
pnpm install
pnpm content
pnpm content:watch
pnpm dev
pnpm lint
pnpm build
```

Run `pnpm lint` and `pnpm build` after implementation work. For visual changes, also inspect the homepage, blog index, and mobile navigation at desktop and mobile widths.

## Definition of done

- Requested behavior is implemented without unrelated route or content changes.
- Desktop and mobile layouts are usable with no horizontal overflow.
- Keyboard focus and menu interaction work.
- Loading, empty, and error states remain intentional.
- Lint and production build pass, or any environment-only limitation is clearly reported.
