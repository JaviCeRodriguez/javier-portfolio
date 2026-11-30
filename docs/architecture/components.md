# Components

## Route composition

| Route | Composition | Evidence |
|---|---|---|
| `/` | Navigation, Hero, Skills, Experience, Contact | `app/page.tsx` |
| `/blog` | Navigation and a published-post list from Velite | `app/blog/page.tsx` |
| `/blog/[slug]` | Navigation, table of contents and MDX article renderer | `app/blog/[slug]/page.tsx` |
| `/qr` | QR redirect helper | `app/qr/page.tsx` |
| `/script-spam-calls` | Permanent redirect to an external URL | `app/script-spam-calls/page.tsx` |
| unmatched path | Navigation plus a Spanish 404 state | `app/not-found.tsx` |

## Portfolio sections

`Hero`, `Skills`, `Experience` and `Contact` are presentational server components with
their content defined in the component modules. `Hero` uses `next/image` for the local
`/mate-mac.jpg` asset. (sources: `components/hero.tsx`, `components/skills.tsx`,
`components/experience.tsx`, `components/contact.tsx`)

## Client boundary

`Navigation` is a client component because it uses pathname state and local menu state.
It controls the mobile menu with `aria-expanded`, and closes it when a link is selected.
(source: `components/navigation.tsx`)

## Article rendering

`MdxContent` evaluates Velite-compiled MDX with a shared component map. `MermaidDiagram`
is the isolated client boundary for diagram SVG rendering. `MdxCallout` provides tip/note/
warning callouts inside posts. Covers use `next/image` with Velite-processed `/static/`
assets. (sources: `components/mdx-content.tsx`, `components/mermaid-diagram.tsx`,
`components/mdx-callout.tsx`, `app/blog/[slug]/page.tsx`)
