import Link from "next/link";
import type { SiteSettings } from "@/sanity/lib/types";

export function Footer({ settings }: { settings?: SiteSettings | null }) {
  const year = new Date().getFullYear();
  const siteName = settings?.siteName || "BatasKotaNews";
  return (
    <footer className="mt-16 border-t bg-surface">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-end md:justify-between lg:px-8">
        <div>
          <p className="font-serif text-xl font-bold text-primary">{siteName}</p>
          <p className="mt-2 max-w-md text-sm text-muted">
            {settings?.tagline || "Jurnalisme mendalam, opini, dan berita terpercaya dalam ruang baca yang hangat."}
          </p>
        </div>
        <div className="flex flex-wrap gap-5 text-sm">
          <Link href="/latest" className="hover:text-accent">Berita Terbaru</Link>
          <Link href="/categories" className="hover:text-accent">Kategori</Link>
          <Link href="/about" className="hover:text-accent">Tentang &amp; Kontak</Link>
        </div>
      </div>
      <div className="border-t">
        <p className="mx-auto max-w-5xl px-4 py-4 text-xs text-muted sm:px-6 lg:px-8">
          © {year} {siteName}. Seluruh hak cipta dilindungi.
        </p>
      </div>
    </footer>
  );
}
