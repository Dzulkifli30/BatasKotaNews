import { defineField, defineType } from "sanity";

export const authorType = defineType({
  name: "author",
  title: "Tim / Redaksi",
  type: "document",
  fields: [
    defineField({
      name: "role",
      title: "Jabatan / Posisi",
      type: "string",
      description: "Contoh: Pemimpin Redaksi, Editor, Reporter",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "name",
      title: "Nama",
      type: "string",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "role",
    },
    prepare({ title, subtitle }) {
      return {
        title: subtitle ? `${subtitle} : ${title}` : title,
      };
    },
  },
});
