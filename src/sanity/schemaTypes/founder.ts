import { defineField, defineType } from "sanity";

export const founder = defineType({
  name: "founder",
  title: "Founders",
  type: "document",
  description: "People who founded MURISA. Founders do not need an executive position.",
  orderings: [{ title: "Display order", name: "displayOrder", by: [{ field: "order", direction: "asc" }] }],
  fields: [
    defineField({ name: "name", title: "Full name", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "photo", title: "Photo", type: "image", options: { hotspot: true }, fields: [{ name: "alt", title: "Image description (optional)", description: "You may briefly identify the founder or leave this empty.", type: "string" }] }),
    defineField({ name: "biography", title: "Short biography", description: "A short introduction or contribution to the founding of MURISA.", type: "text", rows: 5 }),
    defineField({ name: "order", title: "Display order", description: "Lower numbers appear first.", type: "number", initialValue: 0 }),
  ],
  preview: { select: { title: "name", media: "photo" }, prepare: ({ title, media }) => ({ title, subtitle: "Founder", media }) },
});
