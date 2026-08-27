import { defineArrayMember, defineField, defineType } from "sanity";

export const donationSettings = defineType({
  name: "donationSettings",
  title: "Donation Settings",
  type: "document",
  description: "Control the donation page and the approved ways supporters can contribute.",
  fields: [
    defineField({
      name: "enabled",
      title: "Accept donations",
      description: "Turn this on only after the receiving details have been verified by MURISA.",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "heading",
      title: "Page heading",
      type: "string",
      initialValue: "Support the MURISA community",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "introduction",
      title: "Introduction",
      type: "text",
      rows: 4,
      initialValue: "Your contribution helps us support students, celebrate our culture, and deliver meaningful community initiatives.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "usageNote",
      title: "How donations are used",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "methods",
      title: "Donation methods",
      description: "Add only official, verified MURISA receiving accounts.",
      type: "array",
      of: [
        defineArrayMember({
          name: "donationMethod",
          title: "Donation method",
          type: "object",
          fields: [
            defineField({ name: "name", title: "Method name", description: "For example: Mobile Money or Bank transfer.", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "accountName", title: "Account name", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "accountNumber", title: "Account number / phone number", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "provider", title: "Provider / bank", type: "string" }),
            defineField({ name: "instructions", title: "Instructions", type: "text", rows: 3 }),
          ],
          preview: {
            select: { title: "name", accountName: "accountName", provider: "provider" },
            prepare: ({ title, accountName, provider }) => ({
              title,
              subtitle: [provider, accountName].filter(Boolean).join(" · "),
            }),
          },
        }),
      ],
    }),
    defineField({
      name: "paymentLink",
      title: "Secure payment link (optional)",
      description: "A verified HTTPS checkout or donation link supplied by your payment provider.",
      type: "url",
      validation: (rule) => rule.uri({ scheme: ["https"] }),
    }),
    defineField({
      name: "contactEmail",
      title: "Donation enquiries email",
      type: "email",
    }),
  ],
  preview: {
    select: { enabled: "enabled", heading: "heading" },
    prepare: ({ enabled, heading }) => ({
      title: heading || "Donation Settings",
      subtitle: enabled ? "Donations enabled" : "Donations not yet enabled",
    }),
  },
});
