import { defineField, defineType } from "sanity";

const leadershipRoles = [
  "President",
  "Vice President",
  "Speaker",
  "Deputy Speaker",
  "General Secretary",
  "Finance Secretary / Treasurer",
  "Welfare Secretary",
  "Publicity Secretary",
  "Deputy Publicity Secretary",
  "Project Coordinator",
  "External Affairs Coordinator",
  "Mobilizer",
];

export const leader = defineType({
  name: "leader",
  title: "Executive Committee",
  type: "document",
  orderings: [{ title: "Display order", name: "displayOrder", by: [{ field: "order", direction: "asc" }] }],
  fields: [
    defineField({ name: "name", title: "Full name", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "role",
      title: "Position",
      type: "string",
      options: { list: leadershipRoles },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "course",
      title: "Course / programme",
      description: "For example: Bachelor of Software Engineering.",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "yearOfStudy",
      title: "Year of study",
      description: "For example: Year 2, Year 4, or Graduate student.",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "photo", title: "Photo", type: "image", options: { hotspot: true }, fields: [{ name: "alt", title: "Image description (optional)", description: "You may briefly identify the person or leave this empty.", type: "string" }] }),
    defineField({ name: "biography", title: "Biography", type: "text", rows: 5, validation: (rule) => rule.required() }),
    defineField({ name: "order", title: "Display order", type: "number", initialValue: 0 }),
  ],
  preview: {
    select: { title: "name", role: "role", course: "course", year: "yearOfStudy", media: "photo" },
    prepare: ({ title, role, course, year, media }) => ({
      title,
      subtitle: [role, course, year].filter(Boolean).join(" · "),
      media,
    }),
  },
});
