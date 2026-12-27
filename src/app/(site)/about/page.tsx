import { Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { fetchSanity } from "@/sanity/lib/client";
import { allAuthorsQuery, siteSettingsQuery } from "@/sanity/lib/queries";
import type { Author, SiteSettings } from "@/sanity/lib/types";

export const metadata: Metadata = {
  title: "Tentang",
  description: "Tentang media BatasKotaNews, jajaran tim redaksi, media sosial, dan kontak kami.",
};

const socialLabels: Record<string, string> = {
  instagram: "Instagram",
  twitter: "X / Twitter",
  facebook: "Facebook",
  youtube: "YouTube",
  tiktok: "TikTok",
  linkedin: "LinkedIn",
};

export default async function AboutPage() {
  const [authors, settings] = await Promise.all([
    fetchSanity<Author[]>(allAuthorsQuery, {}, ["author"]),
    fetchSanity<SiteSettings>(siteSettingsQuery, {}, ["settings"]),
  ]);

  const siteName = settings?.siteName || "BatasKotaNews";
  const siteSocialLinks = settings?.socialLinks
    ? Object.entries(settings.socialLinks).filter(([, href]) => Boolean(href))
    : [];

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Tentang Media */}
      <section>
        <h1 className="text-3xl font-bold text-primary sm:text-3xl uppercase">Tentang {siteName}</h1>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted">
          {settings?.aboutDescription ||
            `${siteName} adalah media independen yang menyajikan jurnalisme mendalam, berita terbaru, opini, dan liputan budaya dalam ruang baca yang bersih dan hangat. Kami berkomitmen menghadirkan informasi akurat, berimbang, dan relevan bagi pembaca.`}
        </p>

        {siteSocialLinks.length > 0 && (
          <div className="mt-8">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">Ikuti Media Sosial Kami</h2>
            <div className="mt-3 flex flex-wrap gap-3">
              {siteSocialLinks.map(([key, href]) => (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full border bg-surface px-4 py-2 text-sm font-medium hover:border-accent hover:text-accent"
                >
                  {socialLabels[key] || key}
                </a>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Tim Media (Format: Jabatan : Nama) */}
      <section className="mt-16 border-t pt-12">
        <h1 className="text-3xl font-bold text-primary sm:text-3xl uppercase">Redaksi {siteName}</h1>

        {authors && authors.length > 0 ? (
          <ul className="mt-6 space-y-2 text-base leading-relaxed">
            {authors.map((member) => (
              <li key={member._id}>
                <span className="font-semibold text-foreground">{member.role || "Tim Redaksi"}</span>
                {" : "}
                <span className="text-muted">{member.name}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-6 text-muted">
            Data tim media akan tampil di sini setelah ditambahkan melalui Sanity Studio (Tim / Redaksi).
          </p>
        )}
      </section>

      {/* Kontak (dari Pengaturan Situs) */}
      <section id="kontak" className="mt-16 border-t pt-12">
        <h1 className="text-3xl font-bold uppercase text-primary sm:text-3xl">
          Kontak Kami
        </h1>
        <div className="mt-6 space-y-3 text-sm">
          <div className="flex items-start gap-2">
            <Mail size={16} className="mt-0.5 shrink-0 text-accent" />
            <p className="text-foreground">
              <span className="font-semibold">Email: </span>
              {settings?.contactEmail ? (
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="text-accent underline underline-offset-4"
                >
                  {settings.contactEmail}
                </a>
              ) : (
                <span className="text-muted">Belum diatur di Pengaturan Situs.</span>
              )}
            </p>
          </div>

          <div className="flex items-start gap-2">
            <Phone size={16} className="mt-0.5 shrink-0 text-accent" />
            <p className="text-foreground">
              <span className="font-semibold">Telepon: </span>
              {settings?.contactPhone ? (
                <a
                  href={`tel:${settings.contactPhone}`}
                  className="text-muted hover:text-accent"
                >
                  {settings.contactPhone}
                </a>
              ) : (
                <span className="text-muted">Belum diatur di Pengaturan Situs.</span>
              )}
            </p>
          </div>

          <div className="flex items-start gap-2">
            <MapPin size={16} className="mt-0.5 shrink-0 text-accent" />
            <p className="text-foreground">
              <span className="font-semibold">Alamat: </span>
              <span className="whitespace-pre-line text-muted">
                {settings?.address || "Belum diatur di Pengaturan Situs."}
              </span>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
