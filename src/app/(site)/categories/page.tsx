import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { FeaturedHero } from "@/components/FeaturedHero";
import { fetchSanity } from "@/sanity/lib/client";
import { allCategoriesQuery, postsByCategoryQuery } from "@/sanity/lib/queries";
import type { Category, Post } from "@/sanity/lib/types";

export const metadata: Metadata = {
  title: "Kategori",
  description: "Jelajahi seluruh kategori artikel di Artikelku.",
};

export default async function CategoriesPage() {
  const categories =
    (await fetchSanity<Category[]>(allCategoriesQuery, {}, ["category"])) ?? [];

  const categoriesWithPosts = await Promise.all(
    categories.map(async (category) => ({
      category,
      posts:
        (await fetchSanity<Post[]>(
          postsByCategoryQuery,
          { slug: category.slug },
          ["post", "category"],
        )) ?? [],
    })),
  );

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="max-w-2xl">
        <h1 className="mt-2 text-2xl uppercase font-bold text-primary">
          Kategori
        </h1>
      </header>

      {categoriesWithPosts.length > 0 ? (
        <div className="mt-6 space-y-16">
          {categoriesWithPosts.map(({ category, posts }) => {
            const hero = posts[0];
            const latestPosts = posts.slice(1, 6);

            return (
              <section key={category._id} className="border-t pt-4">
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold text-primary">
                      {category.title}
                    </h2>
                  </div>

                  <Link
                    href={`/categories/${category.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold text-accent transition hover:underline"
                  >
                    Lihat semua ({category.postCount ?? posts.length})
                    <ArrowRight size={16} />
                  </Link>
                </div>

                {hero ? (
                  <FeaturedHero post={hero} latestPosts={latestPosts} showLatestHeading={false} />
                ) : (
                  <p className="rounded-lg border bg-surface p-6 text-sm text-muted">
                    Belum ada artikel pada kategori ini.
                  </p>
                )}
              </section>
            );
          })}
        </div>
      ) : (
        <p className="mt-10 rounded-lg border bg-surface p-6 text-muted">
          Belum ada kategori yang diterbitkan.
        </p>
      )}
    </main>
  );
}