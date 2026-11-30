# Architecture diagrams

## Context

```mermaid
flowchart LR
  Visitor[Visitante] --> Portfolio[Portfolio Next.js]
  Portfolio --> Content[content/blog MDX]
  Portfolio --> Analytics[Analytics]
```

## Components

```mermaid
flowchart TD
  Layout[app/layout.tsx] --> Routes[App Router]
  Routes --> Home[Home page]
  Routes --> BlogIndex[Blog index]
  Routes --> BlogPost[Blog post]
  Home --> Sections[Portfolio components]
  BlogIndex --> BlogLib[lib/blog.ts]
  BlogPost --> BlogLib
  BlogLib --> Velite[".velite collection"]
  BlogPost --> Renderer[MdxContent]
  Renderer --> Mermaid[MermaidDiagram]
  Renderer --> Callout[MdxCallout]
```

## Published blog reading sequence

```mermaid
sequenceDiagram
  participant Visitor
  participant Route as Blog route
  participant Blog as lib/blog
  participant Velite as Velite collection
  Visitor->>Route: Request /blog or /blog/[slug]
  Route->>Blog: getBlogPosts() or getPostBySlug()
  Blog->>Velite: Read compiled posts
  Velite-->>Blog: Typed post data / MDX code
  Blog-->>Route: Normalized content
  Route-->>Visitor: HTML response
```
