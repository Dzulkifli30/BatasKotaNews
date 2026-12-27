import Link from "next/link";
import type { Metadata } from "next";
import { ArticleCard } from "@/components/ArticleCard";
import { FeaturedHero } from "@/components/FeaturedHero";
import { fetchSanity } from "@/sanity/lib/client";
import { allCategoriesQuery, popularPostsQuery, postsByCategoryQuery } from "@/sanity/lib/queries";
import type { Category, Post } from "@/sanity/lib/types";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "BatasKotaNews",
  description: "Jurnalisme mendalam, opini, budaya, dan berita terbaru dari BatasKotaNews.",
};

export default async function Home() {
  const [popular, categories] = await Promise.all([
    fetchSanity<Post[]>(popularPostsQuery, {}, ["post"]),
    fetchSanity<Category[]>(allCategoriesQuery, {}, ["category"]),
  ]);

  const popularList = popular ?? [];
  const hero = popularList[0];
  const otherPopular = popularList.slice(1, 5);
  const mainCategories = (categories ?? []).slice(0, 6);

  const highlights = await Promise.all(
    mainCategories.map(async (category) => ({
      category,
      posts: await fetchSanity<Post[]>(postsByCategoryQuery, { slug: category.slug }, ["post", "category"]),
    })),
  );

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* 5 Berita Terpopuler */}
      {hero ? (
        <section>
          <FeaturedHero post={hero} latestPosts={otherPopular} />
        </section>
      ) : (
        <section className="px-6 py-60 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">BatasKotaNews</p>
          <h1 className="mt-3 font-serif text-4xl font-bold text-primary">Jurnalisme yang layak dibaca.</h1>
          <p className="mx-auto mt-4 max-w-lg text-muted">
            Artikel akan tampil di sini setelah diterbitkan melalui Sanity CMS.
          </p>
        </section>
      )}

      {/* 3 Berita Terbaru per 6 Kategori Utama */}
      {highlights.map(({ category, posts }) =>
        posts && posts.length > 0 ? (
          <section key={category._id} className="mt-16 border-t pt-12">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <h2 className="mt-1 font-serif text-3xl font-bold text-primary">{category.title}</h2>
              </div>
              <Link href={`/categories/${category.slug}`} className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:text-accent-soft hover:underline">
                Artikel Lainnya
                <ArrowRight size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.slice(0, 3).map((post) => (
                <ArticleCard key={post._id} post={post} />
              ))}
            </div>
          </section>
        ) : null,
      )}
    </main>
  );
}
