# Functional flows

## Browse the portfolio

1. A visitor opens `/`.
2. The root layout provides shared metadata, fonts, skip link and analytics.
3. The page renders navigation, profile, skills, experience and contact sections.
4. Navigation links lead to the matching home anchor or `/blog`.

(sources: `app/layout.tsx`, `app/page.tsx`, `components/navigation.tsx`)

## Read the blog index

1. A visitor opens `/blog`.
2. The server reads the local Velite collection of published posts.
3. The page renders a numbered list or an intentional empty state.

(sources: `app/blog/page.tsx`, `lib/blog.ts`)

## Read an article

1. A visitor opens `/blog/[slug]`.
2. The route resolves the local MDX post by slug.
3. For a match, the route renders the header, optional cover, table of contents and
   compiled MDX; Mermaid blocks and Callouts use the shared component map.
4. For no match (or a draft), the route invokes the not-found behavior.

(sources: `app/blog/[slug]/page.tsx`, `lib/blog.ts`, `components/mdx-content.tsx`)
