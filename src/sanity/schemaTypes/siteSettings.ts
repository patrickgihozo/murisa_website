import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Website Settings",
  description: "The main name, logo and public identity used across the website.",
  type: "document",
  fields: [
    defineField({ name: "associationName", title: "Full association name", description: "Example: Makerere University Rwandan International Students Association.", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "shortName", title: "Short name", description: "The abbreviation shown in compact spaces, for example MURISA.", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "description", title: "Short website description", description: "A one- or two-sentence summary used by search engines and when the website is shared.", type: "text", rows: 3 }),
    defineField({ name: "logo", title: "Association logo", description: "Upload a clear square or circular logo.", type: "image", options: { hotspot: true }, fields: [{ name: "alt", title: "Image description", description: "Describe the logo for visitors using screen readers.", type: "string", validation: (rule) => rule.required() }] }),
    defineField({ name: "email", title: "Public email", type: "email" }),
    defineField({ name: "phone", title: "Public phone", type: "string" }),
    defineField({ name: "address", title: "Address", type: "text", rows: 2 }),
    defineField({ name: "footerText", title: "Footer description", description: "The short paragraph shown beside the logo at the bottom of every page.", type: "text", rows: 3 }),
  ],
});
