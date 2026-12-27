import Image from "next/image";
import Link from "next/link";
import { urlForImage } from "@/sanity/lib/image";
import type { Post } from "@/sanity/lib/types";
import { formatTimeAgo } from "@/lib/format";

interface FeaturedHeroProps {
  post: Post;
  latestPosts?: Post[];
  showLatestHeading?: boolean;
}

export function FeaturedHero({
  post,
  latestPosts = [],
  showLatestHeading = true,
}: FeaturedHeroProps) {
  const image = urlForImage(post.mainImage)
    ?.width(1200)
    .height(675)
    .fit("crop")
    .url();

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Kolom Kiri: Berita Utama */}
      <article className="group lg:col-span-7">
        <Link href={`/artikel/${post.slug}`} className="block">
          <div className="relative aspect-video w-full overflow-hidden bg-surface">
            {image ? (
              <Image
                src={image}
                alt={post.mainImage?.alt || post.title}
                width={1200}
                height={675}
                priority
                sizes="(min-width: 1024px) 66vw, 100vw"
                className="size-full object-cover transition duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="size-full bg-surface" />
            )}
          </div>
          <h2 className="mt-4 font-serif text-2xl font-bold leading-tight text-primary transition group-hover:text-accent sm:text-3xl">
            {post.title}
          </h2>
          <time dateTime={post.publishedAt} className="mt-4 block text-sm text-muted">
            {formatTimeAgo(post.publishedAt)}
          </time>
        </Link>
      </article>

      {/* Kolom Kanan: 5 Artikel Terbaru */}
      {latestPosts.length > 0 && (
        <aside className="lg:col-span-5 lg:border-l lg:pl-6">
          {showLatestHeading && (
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-primary">
              Artikel Terbaru
            </h3>
          )}
          <div className="divide-y">
            {latestPosts.slice(0, 4).map((item) => {
              const thumb = urlForImage(item.mainImage)
                ?.width(240)
                .height(180)
                .fit("crop")
                .url();

              return (
                <Link
                  key={item._id}
                  href={`/artikel/${item.slug}`}
                  className="group flex items-start gap-3 py-3.5 first:pt-0 last:pb-0"
                >
                  <div className="h-18 w-24 shrink-0 overflow-hidden bg-surface">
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
                  <h4 className="line-clamp-3 text-sm font-medium leading-snug text-primary transition group-hover:text-accent">
                    {item.title}
                  </h4>
                </Link>
              );
            })}
          </div>
        </aside>
      )}
    </div>
  );
}