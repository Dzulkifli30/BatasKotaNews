import { defineField, defineType } from "sanity";

export const postType = defineType({
  name: "post",
  title: "Artikel",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Judul", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title", maxLength: 96 }, validation: (rule) => rule.required() }),
    defineField({
      name: "mainImage",
      title: "Gambar sampul",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Teks alternatif", type: "string", validation: (rule) => rule.required() })],
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "excerpt", title: "Ringkasan", type: "text", rows: 3, validation: (rule) => rule.max(200) }),
    defineField({ name: "category", title: "Kategori", type: "reference", to: [{ type: "category" }], validation: (rule) => rule.required() }),
    defineField({ name: "author", title: "Penulis", type: "string", description: "Tulis nama penulis artikel secara manual" }),
    defineField({ name: "publishedAt", title: "Tanggal terbit", type: "datetime", validation: (rule) => rule.required() }),
    defineField({ name: "isFeatured", title: "Artikel unggulan", type: "boolean", initialValue: false }),
    defineField({
      name: "body",
      title: "Isi artikel",
      type: "array",
      of: [
        { type: "block" },
        {
          type: "image",
          options: { hotspot: true },
          fields: [defineField({ name: "alt", title: "Teks alternatif", type: "string" }), defineField({ name: "caption", title: "Keterangan gambar", type: "string" })],
        },
      ],
    }),
  ],
  preview: { select: { title: "title", subtitle: "publishedAt", media: "mainImage" } },
});
