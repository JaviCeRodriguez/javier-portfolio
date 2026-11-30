# Data model

## Local persistence

This repository defines no database client, schema, migration directory, cache or queue.
Portfolio information is hard-coded inside its section components; blog content is
compiled at build time from local MDX via Velite. (sources: `components/`, `lib/blog.ts`,
`velite.config.ts`, `content/blog/`)

## Blog post projection

`getBlogPosts` reads the Velite collection and maps it to the application shape below.
(source: `lib/blog.ts`)

| Field | Source |
|---|---|
| `title` | frontmatter `title` |
| `slug` | frontmatter `slug` |
| `date` | frontmatter `date` (ISO) |
| `excerpt` | frontmatter `excerpt` |
| `coverImage` | processed `cover` image `src`, when present |
| `code` | compiled MDX body for an individual post |

Draft posts (`draft: true`) are excluded from the public index and article routes.

## Article rendering

Compiled MDX is rendered with a shared component map (`Callout`, Mermaid-aware `pre`).
Valid Mermaid blocks become SVG in the browser; invalid syntax remains a readable code
block. (sources: `components/mdx-content.tsx`, `components/mermaid-diagram.tsx`,
`components/mdx-callout.tsx`)
