import { posts } from "#site/content";

export interface BlogPost {
  title: string;
  slug: string;
  date: string;
  excerpt: string;
  coverImage?: string;
  coverBlurDataURL?: string;
  coverWidth?: number;
  coverHeight?: number;
  permalink: string;
}

export interface BlogPostWithContent extends BlogPost {
  code: string;
}

function coverSrc(cover: (typeof posts)[number]["cover"]) {
  if (!cover) return undefined;
  if (typeof cover === "string") return cover;
  return cover.src;
}

function toBlogPost(post: (typeof posts)[number]): BlogPost {
  const cover = post.cover && typeof post.cover !== "string" ? post.cover : undefined;

  return {
    title: post.title,
    slug: post.slug,
    date: post.date,
    excerpt: post.excerpt,
    coverImage: coverSrc(post.cover),
    coverBlurDataURL: cover?.blurDataURL,
    coverWidth: cover?.width,
    coverHeight: cover?.height,
    permalink: post.permalink,
  };
}

function isPublished(post: (typeof posts)[number]) {
  return !post.draft;
}

export function getBlogPosts(): BlogPost[] {
  return posts
    .filter(isPublished)
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
    .map(toBlogPost);
}

export function getPostBySlug(slug: string): BlogPostWithContent | null {
  const post = posts.find((entry) => entry.slug === slug && isPublished(entry));
  if (!post) return null;

  return {
    ...toBlogPost(post),
    code: post.code,
  };
}
