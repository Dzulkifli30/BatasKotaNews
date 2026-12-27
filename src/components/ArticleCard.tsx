import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/format";
import { urlForImage } from "@/sanity/lib/image";
import type { Post } from "@/sanity/lib/types";
import { formatTimeAgo } from "@/lib/format";

export function ArticleCard({ post }: { post: Post }) {
  const image = urlForImage(post.mainImage)?.width(800).height(450).fit("crop").url();
  return (
    <article className="group overflow-hidden">
      <Link href={`/artikel/${post.slug}`} className="block aspect-video overflow-hidden bg-background">
        {image ? <Image src={image} alt={post.mainImage?.alt || post.title} width={800} height={450} sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw" className="size-full object-cover transition duration-300 group-hover:scale-[1.02]" /> : <div className="size-full bg-background" />}
      </Link>
      <div className="">
        <h2 className="mt-2 font-serif text-lg font-semibold leading-snug"><Link href={`/artikel/${post.slug}`} className="hover:text-accent">{post.title}</Link></h2>
        {post.excerpt && <p className="mt-2 line-clamp-2 text-sm text-muted">{post.excerpt}</p>}
        <time dateTime={post.publishedAt} className="mt-4 block text-xs text-muted">
          {formatTimeAgo(post.publishedAt)}
        </time>
      </div>
    </article>
  );
}
