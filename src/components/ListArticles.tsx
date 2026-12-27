import Image from "next/image";
import Link from "next/link";
import { formatTimeAgo } from "@/lib/format";
import { urlForImage } from "@/sanity/lib/image";
import type { Post } from "@/sanity/lib/types";

export function ListArticles({ post }: { post: Post }) {
    const image = urlForImage(post.mainImage)
        ?.width(480)
        .height(270)
        .fit("crop")
        .url();

    return (
        <article className="group flex flex-col gap-4 overflow-hidden sm:flex-row sm:items-start">
            <Link
                href={`/artikel/${post.slug}`}
                className="block aspect-video w-full shrink-0 overflow-hidden bg-background sm:w-56 md:w-64"
            >
                {image ? (
                    <Image
                        src={image}
                        alt={post.mainImage?.alt || post.title}
                        width={480}
                        height={270}
                        sizes="(min-width: 640px) 256px, 100vw"
                        className="size-full object-cover transition duration-300 group-hover:scale-[1.02]"
                    />
                ) : (
                    <div className="size-full bg-background" />
                )}
            </Link>

            <div className="flex flex-1 flex-col justify-between">
                <div>
                    <h2 className="font-serif text-lg font-semibold leading-snug sm:text-xl">
                        <Link href={`/artikel/${post.slug}`} className="hover:text-accent">
                            {post.title}
                        </Link>
                    </h2>
                    {post.excerpt && (
                        <p className="mt-2 line-clamp-2 text-sm text-muted">
                            {post.excerpt}
                        </p>
                    )}
                </div>

                <time
                    dateTime={post.publishedAt}
                    className="mt-3 block text-xs text-muted"
                >
                    {formatTimeAgo(post.publishedAt)}
                </time>
            </div>
        </article>
    );
}