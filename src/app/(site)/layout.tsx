import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { fetchSanity } from "@/sanity/lib/client";
import { allCategoriesQuery, siteSettingsQuery } from "@/sanity/lib/queries";
import type { Category, SiteSettings } from "@/sanity/lib/types";

export default async function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [categories, settings] = await Promise.all([
    fetchSanity<Category[]>(allCategoriesQuery, {}, ["category"]),
    fetchSanity<SiteSettings>(siteSettingsQuery, {}, ["settings"]),
  ]);

  return (
    <>
      <Navbar categories={categories ?? []} />
      {children}
      <Footer settings={settings} />
    </>
  );
}
