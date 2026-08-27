import { defineField, defineType } from "sanity";

export const event = defineType({
  name: "event",
  title: "Events",
  type: "document",
  description: "Add upcoming activities and keep a record of past MURISA events.",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "Web address", description: "Click Generate after entering the title.", type: "slug", options: { source: "title" }, validation: (rule) => rule.required() }),
    defineField({ name: "status", title: "Status", type: "string", options: { list: ["Upcoming", "Past"] }, validation: (rule) => rule.required() }),
    defineField({ name: "startsAt", title: "Start date and time", type: "datetime", validation: (rule) => rule.required() }),
    defineField({ name: "location", title: "Location", type: "string" }),
    defineField({ name: "summary", title: "Short summary", description: "Shown on the event card. Aim for one or two sentences.", type: "text", rows: 3 }),
    defineField({ name: "details", title: "Full event information", description: "Optional longer information for the event page.", type: "array", of: [{ type: "block" }] }),
    defineField({ name: "coverImage", title: "Event image", description: "Upload a clear landscape image where possible.", type: "image", options: { hotspot: true }, fields: [{ name: "alt", title: "Image description", description: "Briefly describe what is visible in the photograph.", type: "string" }] }),
  ],
  preview: { select: { title: "title", subtitle: "location", media: "coverImage" } },
});
