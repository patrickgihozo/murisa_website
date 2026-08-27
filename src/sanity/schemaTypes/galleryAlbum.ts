import { defineField, defineType } from "sanity";

export const galleryAlbum = defineType({
  name: "galleryAlbum",
  title: "Gallery Albums",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "Web address", description: "Click Generate after entering the album title.", type: "slug", options: { source: "title" }, validation: (rule) => rule.required() }),
    defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
    defineField({ name: "eventDate", title: "Event date", type: "date" }),
    defineField({ name: "photos", title: "Photos", description: "Upload the best photographs from this activity. You can reorder them by dragging.", type: "array", of: [{ type: "image", options: { hotspot: true }, fields: [{ name: "alt", title: "Image description (optional)", description: "Briefly describe the people or activity shown, or leave this empty.", type: "string" }] }] }),
  ],
});
