# Frontend Engineer Portfolio

Portfolio personal de Javier Rodriguez, construido con Next.js 16 y un blog MDX local
compilado con Velite.

## Features

- Diseño mobile-first con el sistema visual del portfolio
- Blog en MDX versionado en `content/blog/` (componentes React + Mermaid)
- Experiencia, skills y contacto
- Accesibilidad y performance orientadas a Server Components
- Analytics (Vercel + GA4)

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS v4
- **UI:** shadcn-style primitives
- **Content:** Velite + MDX
- **Diagrams:** Mermaid
- **Deployment:** Vercel

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   pnpm install
   ```
3. Run the development server (Velite corre en `predev`):
   ```bash
   pnpm dev
   ```
4. Open [http://localhost:3000](http://localhost:3000)

Para iterar contenido MDX en paralelo:

```bash
pnpm content:watch
```

## Blog content

Published posts live in `content/blog/<slug>/index.mdx` with frontmatter:

```yaml
title: "..."
slug: "..."
date: "YYYY-MM-DD"
excerpt: "..."
cover: "hero.png" # optional, relative to the post folder
draft: false
```

Use `<Callout variant="tip|note|warning">` in MDX without importing it. Mermaid works via
` ```mermaid ` fences or a first-line `@render mermaid` directive inside a code block.

Authoring scratchpads under `/blogs/` remain gitignored; ship content by placing it in
`content/blog/`.

## Project Structure

```
├── app/blog/                 # Blog index and article routes
├── components/
│   ├── mdx-content.tsx       # MDX runtime + component map
│   ├── mdx-callout.tsx       # Callout for posts
│   └── mermaid-diagram.tsx   # Client Mermaid renderer
├── content/blog/             # Versioned MDX posts + assets
├── lib/blog.ts               # Typed access to the Velite collection
└── velite.config.ts          # Content schema and output
```

## License

MIT
