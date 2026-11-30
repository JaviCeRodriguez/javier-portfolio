# Build and deployment

## Local commands

| Task | Command | Evidence |
|---|---|---|
| Compile content | `pnpm content` | `package.json` |
| Watch content | `pnpm content:watch` | `package.json` |
| Development server | `pnpm dev` (runs Velite via `predev`) | `package.json` |
| Production build | `pnpm build` (runs Velite via `prebuild`) | `package.json` |
| Run production server | `pnpm start` | `package.json` |
| Lint | `pnpm lint` | `package.json` |

## Runtime topology

The codebase is a single Next.js runtime. Blog content is compiled at build time from
`content/blog/`; no `ZENBLOG_BLOG_ID` is required for the blog. Generated Velite output
lives in `.velite/` (gitignored) and processed assets under `public/static/`.
(sources: `velite.config.ts`, `lib/blog.ts`, `app/blog/page.tsx`, `app/blog/[slug]/page.tsx`)

## Deployment evidence

`@vercel/analytics` is installed and rendered in the root layout, which indicates a
Vercel integration. No `vercel.json`, Dockerfile, CI workflow, infrastructure-as-code
or documented hosting configuration was found in the repository.
(sources: `package.json`, `app/layout.tsx`)

## Open questions / to verify

- Confirm the production Vercel project, domains, preview policy and environment-variable
  scopes in the deployment provider.
- Confirm whether lint and build run in continuous integration; no workflow file was found.
