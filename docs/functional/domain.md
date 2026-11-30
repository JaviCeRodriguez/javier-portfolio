# Functional domain

## Concepts

| Concept | Meaning in the application | Evidence |
|---|---|---|
| Portfolio | The public professional site, organized as home sections | `app/page.tsx`, `components/` |
| Navigation item | Link to a home anchor or the blog route | `components/navigation.tsx` |
| Blog post | A published local MDX entry normalized for the site | `lib/blog.ts`, `content/blog/` |
| Article content | Compiled MDX with shared React components and Mermaid | `components/mdx-content.tsx`, `components/mermaid-diagram.tsx` |

## Rules

- Velite publishes the post list returned to the blog index (`draft: false` only).
- A post URL uses the frontmatter `slug`.
- A non-existent or draft slug leads to the app's not-found experience.
- The portfolio language is Spanish as declared by the root HTML element.

(sources: `lib/blog.ts`, `app/blog/[slug]/page.tsx`, `app/layout.tsx`)
