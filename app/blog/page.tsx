import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { getBlogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notas sobre frontend, equipos y el oficio detrás de los productos digitales.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Blog | Javier Rodriguez",
    description: "Notas sobre frontend, equipos y el oficio detrás de los productos digitales.",
    url: "/blog",
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Blog | Javier Rodriguez",
    description: "Notas sobre frontend, equipos y el oficio detrás de los productos digitales.",
  },
};

export default function BlogPage() {
  const posts = getBlogPosts();

  return (
    <>
      <Navigation />
      <main id="main-content" className="site-container pb-24 pt-16 md:pb-36 md:pt-24">
        <header className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="eyebrow mb-5 text-accent">Notas desde el taller</p>
            <h1 className="text-[clamp(4rem,10vw,9rem)] leading-[0.85]">Blog</h1>
          </div>
          <p className="mb-0 max-w-[34ch] text-lg text-muted-foreground md:col-span-3 md:col-start-10">
            Ideas sobre frontend, equipos y el oficio detrás de los productos digitales.
          </p>
        </header>
        <section aria-label="Artículos publicados" className="mt-16 border-t border-border md:ml-[16.66%] md:mt-24">
          {posts.length === 0 && (
            <div className="grid gap-4 py-12 sm:grid-cols-[1fr_2fr]">
              <h2 className="text-xl">Todavía no hay publicaciones.</h2>
              <p className="mb-0 max-w-[46ch] text-muted-foreground">
                La primera nota todavía está tomando forma. Mientras tanto, podés recorrer el resto del portfolio.
              </p>
            </div>
          )}
          <ol>
            {posts.map((post, index) => (
              <li key={post.slug}>
                <Link
                  href={post.permalink}
                  className="group grid gap-5 border-t border-border py-8 no-underline first:border-t-0 sm:grid-cols-[4rem_1fr_auto] sm:items-start md:py-10"
                >
                  <span className="font-mono text-xs text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <article
                    className={post.coverImage ? "grid gap-6 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-8" : undefined}
                  >
                    {post.coverImage && (
                      <figure className="aspect-video overflow-hidden rounded-lg bg-muted lg:aspect-[4/3]">
                        <Image
                          src={post.coverImage}
                          alt={`Imagen de portada de ${post.title}`}
                          width={post.coverWidth ?? 480}
                          height={post.coverHeight ?? 360}
                          placeholder={post.coverBlurDataURL ? "blur" : "empty"}
                          blurDataURL={post.coverBlurDataURL}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.025]"
                        />
                      </figure>
                    )}
                    <div>
                      <h2 className="max-w-[22ch] text-3xl transition-colors group-hover:text-accent md:text-5xl">
                        {post.title}
                      </h2>
                      {post.excerpt && <p className="mt-4 max-w-[58ch] text-muted-foreground">{post.excerpt}</p>}
                    </div>
                  </article>
                  <time dateTime={post.date} className="font-mono text-xs text-muted-foreground">
                    {new Date(post.date).toLocaleDateString("es-AR", {
                      year: "numeric",
                      month: "short",
                      day: "2-digit",
                    })}
                  </time>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </>
  );
}
