import { defineField, defineType } from "sanity";

export const newsArticle = defineType({
  name: "newsArticle",
  title: "News",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "Web address", description: "Click Generate after entering the title.", type: "slug", options: { source: "title" }, validation: (rule) => rule.required() }),
    defineField({ name: "category", title: "Category", type: "string", options: { list: ["Announcement", "Publication"] }, validation: (rule) => rule.required() }),
    defineField({ name: "publishedAt", title: "Published at", type: "datetime", initialValue: () => new Date().toISOString() }),
    defineField({ name: "excerpt", title: "Short summary", description: "Shown on the news card. Keep it below 220 characters.", type: "text", rows: 3, validation: (rule) => rule.max(220) }),
    defineField({ name: "body", title: "Article content", type: "array", of: [{ type: "block" }] }),
    defineField({ name: "coverImage", title: "Cover image", type: "image", options: { hotspot: true }, fields: [{ name: "alt", title: "Alternative text", type: "string" }] }),
  ],
  preview: { select: { title: "title", subtitle: "category", media: "coverImage" } },
});
