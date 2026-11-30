import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MdxContent } from "@/components/mdx-content";
import { Navigation } from "@/components/navigation";
import { TableOfContents } from "@/components/table-of-contents";
import { getBlogPosts, getPostBySlug } from "@/lib/blog";

export function generateStaticParams() {
  return getBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: { absolute: `${post.title} | Javier Rodriguez` },
    description: post.excerpt || undefined,
    alternates: { canonical: post.permalink },
    openGraph: {
      title: post.title,
      description: post.excerpt || undefined,
      type: "article",
      locale: "es_AR",
      publishedTime: post.date,
      images: post.coverImage ? [{ url: post.coverImage, alt: `Portada de ${post.title}` }] : undefined,
    },
    twitter: {
      card: post.coverImage ? "summary_large_image" : "summary",
      title: post.title,
      description: post.excerpt || undefined,
      images: post.coverImage ? [post.coverImage] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  return (
    <>
      <Navigation />
      <TableOfContents />
      <main id="main-content" className="site-container pb-24 pt-12 md:pb-36 md:pt-20">
        <Link href="/blog" className="text-link text-sm">
          ← Volver al blog
        </Link>
        <article className="mt-12 xl:pr-80">
          <header className="max-w-5xl">
            <time dateTime={post.date} className="font-mono text-xs text-accent">
              {new Date(post.date).toLocaleDateString("es-AR", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <h1 className="mt-5 max-w-[18ch] text-[clamp(2.9rem,4.8vw,4.9rem)] leading-[0.94]">
              {post.title}
            </h1>
            {post.excerpt && (
              <p className="mt-7 max-w-[56ch] text-xl leading-relaxed text-muted-foreground">
                {post.excerpt}
              </p>
            )}
          </header>

          {post.coverImage && (
            <figure className="mt-12 overflow-hidden rounded-xl bg-muted">
              <Image
                src={post.coverImage}
                alt={`Portada de ${post.title}`}
                width={post.coverWidth ?? 1600}
                height={post.coverHeight ?? 900}
                placeholder={post.coverBlurDataURL ? "blur" : "empty"}
                blurDataURL={post.coverBlurDataURL}
                className="max-h-[42rem] w-full object-cover"
                priority
              />
            </figure>
          )}

          <div className="article-content mt-14 max-w-3xl border-t border-border pt-10 md:mt-20 md:pt-14">
            <MdxContent code={post.code} />
          </div>
        </article>
      </main>
    </>
  );
}
