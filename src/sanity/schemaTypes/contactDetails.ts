import { defineField, defineType } from "sanity";

export const contactDetails = defineType({
  name: "contactDetails",
  title: "Contact Information",
  description: "Public contact and social-media information shown on the website.",
  type: "document",
  fields: [
    defineField({ name: "email", title: "Email", type: "email", validation: (rule) => rule.required() }),
    defineField({ name: "phone", title: "Phone", type: "string" }),
    defineField({ name: "address", title: "Address", type: "text", rows: 2 }),
    defineField({ name: "mapUrl", title: "Google Maps URL", type: "url" }),
    defineField({ name: "facebook", title: "Facebook URL", type: "url" }),
    defineField({ name: "instagram", title: "Instagram URL", type: "url" }),
    defineField({ name: "x", title: "X/Twitter URL", type: "url" }),
  ],
});
