import type { Metadata } from "next";
// import { ArticleCard } from "@/components/ArticleCard";
import { ListArticles } from "@/components/ListArticles";
import { fetchSanity } from "@/sanity/lib/client";
import { latestPostQuery } from "@/sanity/lib/queries";
import type { Post } from "@/sanity/lib/types";

export const metadata: Metadata = {
  title: "Berita Terbaru",
  description: "Kumpulan berita dan artikel terbaru dari BatasKotaNews.",
};

export default async function LatestPage() {
  const posts = await fetchSanity<Post[]>(latestPostQuery, {}, ["post"]);

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      {/* <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Arsip Terkini</p> */}
      <h1 className="mt-2 text-4xl font-bold text-primary border-b-2 lg:w-1/2 w-fit pb-2">Berita Terbaru</h1>
      {posts && posts.length > 0 ? (
        <div className="mt-10 grid gap-10">
          {posts.map((post) => (
            <ListArticles key={post._id} post={post} />
          ))}
        </div>
      ) : (
        <p className="mt-8 rounded-lg border bg-surface p-6 text-muted">
          Belum ada berita terbaru yang diterbitkan.
        </p>
      )}
    </main>
  );
}
