import { defineField, defineType } from "sanity";

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Pengaturan Situs",
  type: "document",
  fields: [
    defineField({ name: "siteName", title: "Nama Media", type: "string", initialValue: "BatasKotaNews" }),
    defineField({ name: "tagline", title: "Tagline", type: "string" }),
    defineField({ name: "aboutDescription", title: "Tentang Media", type: "text", rows: 4 }),
    defineField({ name: "contactEmail", title: "Email Kontak", type: "email" }),
    defineField({ name: "contactPhone", title: "Nomor Telepon", type: "string" }),
    defineField({ name: "address", title: "Alamat", type: "text", rows: 3 }),
    defineField({
      name: "socialLinks",
      title: "Media Sosial",
      type: "object",
      fields: [
        defineField({ name: "instagram", title: "Instagram", type: "url" }),
        defineField({ name: "twitter", title: "X / Twitter", type: "url" }),
        defineField({ name: "facebook", title: "Facebook", type: "url" }),
        defineField({ name: "youtube", title: "YouTube", type: "url" }),
        defineField({ name: "tiktok", title: "TikTok", type: "url" }),
        defineField({ name: "linkedin", title: "LinkedIn", type: "url" }),
      ],
    }),
  ],
});
