import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { fetchSanity } from "@/sanity/lib/client";
import { sitemapCategoriesQuery, sitemapPostsQuery } from "@/sanity/lib/queries";

type SitemapItem = { slug: string; _updatedAt: string };

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, categories] = await Promise.all([
    fetchSanity<SitemapItem[]>(sitemapPostsQuery, {}, ["post"]),
    fetchSanity<SitemapItem[]>(sitemapCategoriesQuery, {}, ["category"]),
  ]);
  const pages: MetadataRoute.Sitemap = [
    { url: new URL("/", siteUrl).toString(), lastModified: new Date(), changeFrequency: "daily", priority: 1 },
    { url: new URL("/latest", siteUrl).toString(), lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    { url: new URL("/categories", siteUrl).toString(), lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: new URL("/about", siteUrl).toString(), lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
  ];
  return [
    ...pages,
    ...(posts ?? []).map((post) => ({
      url: new URL(`/artikel/${post.slug}`, siteUrl).toString(),
      lastModified: new Date(post._updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...(categories ?? []).map((category) => ({
      url: new URL(`/categories/${category.slug}`, siteUrl).toString(),
      lastModified: new Date(category._updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
