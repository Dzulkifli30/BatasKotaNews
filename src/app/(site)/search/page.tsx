import type { Metadata } from "next";
import { ArticleCard } from "@/components/ArticleCard";
import { fetchSanity } from "@/sanity/lib/client";
import { searchPostsQuery } from "@/sanity/lib/queries";
import type { Post } from "@/sanity/lib/types";

export const metadata: Metadata = {
  title: "Pencarian",
  description: "Cari berita dan artikel di BatasKotaNews.",
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const query = q.trim();
  const posts = query
    ? await fetchSanity<Post[]>(searchPostsQuery, { q: `*${query}*` }, ["post"])
    : [];

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 min-h-[70vh]">
      <h1 className="mt-2 font-serif text-xl font-bold text-primary sm:text-4xl">
        {query ? `Hasil Pencarian untuk "${query}"` : "Cari berita & artikel"}
      </h1>
      {query ? (
        posts && posts.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {posts.map((post) => (
              <ArticleCard key={post._id} post={post} />
            ))}
          </div>
        ) : (
          <p className="mt-8 text-muted">
            Tidak ditemukan artikel yang cocok dengan kata kunci &ldquo;{query}&rdquo;.
          </p>
        )
      ) : (
        <p className="mt-6 text-muted">Masukkan kata kunci di kolom pencarian di atas untuk menemukan artikel.</p>
      )}
    </main>
  );
}
