import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArticleCard } from "@/components/ArticleCard";
import { PortableTextCustom } from "@/components/PortableTextCustom";
import { formatDate, readingTime } from "@/lib/format";
import { fetchSanity } from "@/sanity/lib/client";
import { urlForImage } from "@/sanity/lib/image";
import {
  popularPostsQuery,
  postBySlugQuery,
  latestTenPostsQuery,
} from "@/sanity/lib/queries";
import type { Post } from "@/sanity/lib/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchSanity<Post>(postBySlugQuery, { slug }, ["post"]);
  if (!post) return { title: "Artikel tidak ditemukan" };
  const image = urlForImage(post.mainImage)
    ?.width(1200)
    .height(630)
    .fit("crop")
    .url();
  return {
    title: post.title,
    description: post.excerpt || `Baca ${post.title} di BatasKotaNews.`,
    alternates: { canonical: `/artikel/${post.slug}` },
    openGraph: {
      type: "article",
      publishedTime: post.publishedAt,
      images: image ? [{ url: image, alt: post.mainImage?.alt || post.title }] : [],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const [post, latestRaw] = await Promise.all([
    fetchSanity<Post>(postBySlugQuery, { slug }, ["post"]),
    // Ganti popularPostsQuery dengan latestPostsQuery jika sudah ada di queries.ts
    fetchSanity<Post[]>(popularPostsQuery, {}, ["post"]),
  ]);

  if (!post) notFound();

  const recentPosts =
    (await fetchSanity<Post[]>(latestTenPostsQuery, { slug }, ["post"])) ?? [];

  // Acak urutan (Fisher-Yates) tanpa mengubah array asli, lalu ambil 3
  const pool = recentPosts.filter((item) => item.slug !== slug).slice(0, 10);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  const related = pool.slice(0, 3);

  // Filter agar artikel yang sedang dibuka tidak muncul di daftar berita terkini
  const latestPosts = (latestRaw ?? [])
    .filter((item) => item.slug !== slug)
    .slice(0, 3);

  const image = urlForImage(post.mainImage)
    ?.width(1400)
    .height(788)
    .fit("crop")
    .url();

  return (
    <main>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Kolom Kiri: Isi Artikel */}
          <article className="lg:col-span-8">
            <header>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
                <Link
                  href={`/categories/${post.category?.slug}`}
                  className="font-medium uppercase tracking-wider text-accent"
                >
                  {post.category?.title || "Artikel"}
                </Link>
                <span className="text-muted">{formatDate(post.publishedAt)}</span>
                <span className="text-muted">
                  {readingTime(post.body)} menit baca
                </span>
              </div>

              <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
                {post.title}
              </h1>

              {post.excerpt && (
                <p className="mt-5 text-lg leading-relaxed text-muted">
                  {post.excerpt}
                </p>
              )}

              {post.author && (
                <p className="mt-5 text-sm text-muted">
                  Oleh{" "}
                  <span className="font-medium text-foreground">
                    {post.author}
                  </span>
                </p>
              )}
            </header>

            {image && (
              <figure className="my-9 aspect-video overflow-hidden rounded-lg">
                <Image
                  src={image}
                  alt={post.mainImage?.alt || post.title}
                  width={1400}
                  height={788}
                  priority
                  sizes="(min-width: 1024px) 66vw, 100vw"
                  className="size-full object-cover"
                />
              </figure>
            )}

            {post.body && <PortableTextCustom value={post.body} />}
          </article>

          {/* Kolom Kanan: Sidebar Sticky 3 Berita Terkini */}
          {latestPosts.length > 0 && (
            <aside className="lg:sticky lg:top-30 lg:col-span-4 lg:pl-8">
              <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-primary">
                Berita Terkini
              </h2>
              <div className="divide-y">
                {latestPosts.map((item) => {
                  const thumb = urlForImage(item.mainImage)
                    ?.width(240)
                    .height(180)
                    .fit("crop")
                    .url();

                  return (
                    <Link
                      key={item._id}
                      href={`/artikel/${item.slug}`}
                      className="group flex items-start gap-3 py-4 first:pt-0 last:pb-0"
                    >
                      <div className="h-18 w-24 shrink-0 overflow-hidden rounded bg-surface">
                        {thumb ? (
                          <Image
                            src={thumb}
                            alt={item.mainImage?.alt || item.title}
                            width={240}
                            height={180}
                            className="size-full object-cover transition duration-300 group-hover:scale-105"
                          />
                        ) : (
                          <div className="size-full bg-surface" />
                        )}
                      </div>
                      <h3 className="line-clamp-3 text-sm font-medium leading-snug text-primary transition group-hover:text-accent">
                        {item.title}
                      </h3>
                    </Link>
                  );
                })}
              </div>
            </aside>
          )}
        </div>
      </div>

      {/* Bagian Artikel Terkait */}
      {related.length > 0 && (
        <section className="mx-auto max-w-6xl border-t px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-wider text-accent">
            Bacaan lanjutan
          </p>
          <h2 className="mt-1 font-serif text-3xl font-semibold">
            Artikel lainnya
          </h2>
          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ArticleCard key={item._id} post={item} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}