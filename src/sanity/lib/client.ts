import { createClient } from "next-sanity";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;

export const hasSanityConfig = Boolean(projectId && dataset);

const isDev = process.env.NODE_ENV === "development";

export const sanityClient = hasSanityConfig
  ? createClient({
      projectId,
      dataset,
      apiVersion: "2025-02-19",
      useCdn: !isDev,
      perspective: "published",
    })
  : null;

export async function fetchSanity<T>(query: string, params: Record<string, string> = {}, tags: string[] = []): Promise<T | null> {
  if (!sanityClient) return null;
  return sanityClient.fetch<T>(query, params, {
    next: { revalidate: isDev ? 0 : 3600, tags },
  });
}
