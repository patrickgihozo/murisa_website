import { defineField, defineType } from "sanity";

const pageOptions = [
  { title: "Home", value: "home" },
  { title: "About", value: "about" },
  { title: "Leadership", value: "leadership" },
  { title: "Events", value: "events" },
  { title: "Gallery", value: "gallery" },
  { title: "News", value: "news" },
  { title: "Membership", value: "membership" },
  { title: "Constitution", value: "constitution" },
  { title: "Contact", value: "contact" },
];

const showOn = (...pages: string[]) =>
  ({ parent }: { parent?: { slug?: string } }) => !pages.includes(parent?.slug ?? "");

export const pageContent = defineType({
  name: "pageContent",
  title: "Website Page",
  type: "document",
  description: "Edit the headings and sections shown on this website page.",
  fields: [
    defineField({ name: "title", title: "Page name", type: "string", readOnly: true, validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "Page location", type: "string", hidden: true, options: { list: pageOptions }, validation: (rule) => rule.required() }),
    defineField({ name: "eyebrow", title: "Small heading above the main title", description: "Example: Who we are or Stay informed.", type: "string" }),
    defineField({ name: "heading", title: "Main page heading", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "introduction", title: "Page introduction", type: "text", rows: 3 }),
    defineField({ name: "sectionTitle", title: "Main section heading", description: "The heading immediately below the page banner.", type: "string", hidden: showOn("leadership", "events", "gallery", "news") }),
    defineField({ name: "seoDescription", title: "Search result description", description: "Keep this below 160 characters.", type: "text", rows: 3, validation: (rule) => rule.max(160) }),

    defineField({ name: "heroTagline", title: "Hero small heading", type: "string", hidden: showOn("home") }),
    defineField({ name: "heroPrimaryButton", title: "Main button text", type: "string", hidden: showOn("home") }),
    defineField({ name: "heroSecondaryButton", title: "Second button text", type: "string", hidden: showOn("home") }),
    defineField({ name: "welcomeHeading", title: "Welcome section heading", type: "string", hidden: showOn("home") }),
    defineField({ name: "welcomeText", title: "Welcome section text", type: "text", rows: 4, hidden: showOn("home") }),
    defineField({ name: "welcomeLinkText", title: "Welcome section link text", type: "string", hidden: showOn("home") }),
    defineField({ name: "motto", title: "Association motto", type: "string", hidden: showOn("home") }),
    defineField({ name: "newsHeading", title: "Latest news heading", type: "string", hidden: showOn("home") }),
    defineField({ name: "ctaHeading", title: "Membership call-to-action heading", type: "string", hidden: showOn("home") }),
    defineField({ name: "ctaText", title: "Membership call-to-action text", type: "text", rows: 2, hidden: showOn("home") }),
    defineField({ name: "ctaButton", title: "Membership button text", type: "string", hidden: showOn("home") }),

    defineField({ name: "storyHeading", title: "Story section heading", type: "string", hidden: showOn("about") }),
    defineField({ name: "storyParagraphs", title: "Our story paragraphs", type: "array", of: [{ type: "text", rows: 3 }], hidden: showOn("about") }),
    defineField({ name: "visionHeading", title: "Vision heading", type: "string", hidden: showOn("about") }),
    defineField({ name: "visionText", title: "Vision statement", type: "text", rows: 3, hidden: showOn("about") }),
    defineField({ name: "missionHeading", title: "Mission heading", type: "string", hidden: showOn("about") }),
    defineField({ name: "missionText", title: "Mission statement", type: "text", rows: 3, hidden: showOn("about") }),
    defineField({ name: "objectives", title: "Objectives", type: "array", of: [{ type: "string" }], hidden: showOn("about") }),
    defineField({ name: "values", title: "Core values", type: "array", of: [{ type: "string" }], hidden: showOn("about") }),

    defineField({ name: "benefits", title: "Membership benefits", type: "array", of: [{ type: "object", fields: [defineField({ name: "title", title: "Benefit", type: "string", validation: (rule) => rule.required() }), defineField({ name: "text", title: "Explanation", type: "text", rows: 2 })], preview: { select: { title: "title", subtitle: "text" } } }], hidden: showOn("membership") }),
    defineField({ name: "eligibilityHeading", title: "Eligibility heading", type: "string", hidden: showOn("membership") }),
    defineField({ name: "eligibilityText", title: "Who can join", type: "text", rows: 4, hidden: showOn("membership") }),
    defineField({ name: "joinHeading", title: "Joining instructions heading", type: "string", hidden: showOn("membership") }),
    defineField({ name: "joinSteps", title: "Steps to join", type: "array", of: [{ type: "object", fields: [defineField({ name: "title", title: "Step title", type: "string", validation: (rule) => rule.required() }), defineField({ name: "text", title: "Instructions", type: "text", rows: 2 })], preview: { select: { title: "title", subtitle: "text" } } }], hidden: showOn("membership") }),
    defineField({ name: "joinButton", title: "Joining button text", type: "string", hidden: showOn("membership") }),

    defineField({ name: "documentHeading", title: "Document heading", type: "string", hidden: showOn("constitution") }),
    defineField({ name: "documentText", title: "Document description", type: "text", rows: 3, hidden: showOn("constitution") }),
    defineField({ name: "constitutionFile", title: "Constitution PDF", description: "Upload the approved PDF document.", type: "file", options: { accept: "application/pdf" }, hidden: showOn("constitution") }),
  ],
  preview: { select: { title: "title", subtitle: "slug" } },
});
