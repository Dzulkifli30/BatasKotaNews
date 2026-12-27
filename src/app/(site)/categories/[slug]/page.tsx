import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { FeaturedHero } from "@/components/FeaturedHero";
import { ListArticles } from "@/components/ListArticles";
import { fetchSanity } from "@/sanity/lib/client";
import { categoryBySlugQuery, postsByCategoryQuery } from "@/sanity/lib/queries";
import type { Category, Post } from "@/sanity/lib/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = await fetchSanity<Category>(
    categoryBySlugQuery,
    { slug },
    ["category"],
  );
  if (!category) return { title: "Kategori tidak ditemukan" };
  return {
    title: category.title,
    description:
      category.description || `Kumpulan artikel kategori ${category.title}.`,
    alternates: { canonical: `/categories/${category.slug}` },
  };
}

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = await fetchSanity<Category>(
    categoryBySlugQuery,
    { slug },
    ["category"],
  );
  if (!category) notFound();

  const posts =
    (await fetchSanity<Post[]>(postsByCategoryQuery, { slug }, [
      "post",
      "category",
    ])) ?? [];

  const hero = posts[0];
  const latestPosts = posts.slice(1, 5); // 5 artikel untuk sidebar FeaturedHero
  const remainingPosts = posts.slice(5); // Sisa artikel untuk ListArticles

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-8 pb-2">
        <h1 className="mt-2 text-2xl font-bold uppercase text-primary">
          {category.title}
        </h1>
      </header>

      {hero ? (
        <>
          <section>
            <FeaturedHero
              post={hero}
              latestPosts={latestPosts}
              showLatestHeading={false}
            />
          </section>

          {remainingPosts.length > 0 && (
            <section className="mt-12 border-t pt-10">
              <div className="divide-y">
                {remainingPosts.map((post) => (
                  <div key={post._id} className="py-6 first:pt-0 last:pb-0">
                    <ListArticles post={post} />
                  </div>
                ))}
              </div>
            </section>
          )}
        </>
      ) : (
        <p className="mt-10 rounded-lg border bg-surface p-6 text-muted">
          Belum ada artikel dalam kategori ini.
        </p>
      )}
    </main>
  );
}