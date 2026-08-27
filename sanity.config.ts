"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";

import { dataset, projectId } from "./src/sanity/env";
import { PublishNowAction } from "./src/sanity/actions/publish-now";
import { schemaTypes } from "./src/sanity/schemaTypes";
import { websiteStructure } from "./src/sanity/structure";

const singletonTypes = new Set(["siteSettings", "pageContent", "contactDetails", "donationSettings"]);

export default defineConfig({
  name: "murisa",
  title: "MURISA Website Editor",
  basePath: "/studio",
  projectId,
  dataset,
  plugins: [structureTool({ structure: websiteStructure })],
  schema: {
    types: schemaTypes,
    templates: (templates) => [
      ...templates.filter((template) => !singletonTypes.has(template.schemaType)),
      { id: "page-home", title: "Home page", schemaType: "pageContent", value: { title: "Home page", slug: "home" } },
      { id: "page-about", title: "About page", schemaType: "pageContent", value: { title: "About page", slug: "about" } },
      { id: "page-leadership", title: "Leadership page", schemaType: "pageContent", value: { title: "Leadership page", slug: "leadership" } },
      { id: "page-events", title: "Events page", schemaType: "pageContent", value: { title: "Events page", slug: "events" } },
      { id: "page-gallery", title: "Gallery page", schemaType: "pageContent", value: { title: "Gallery page", slug: "gallery" } },
      { id: "page-news", title: "News page", schemaType: "pageContent", value: { title: "News page", slug: "news" } },
      { id: "page-membership", title: "Membership page", schemaType: "pageContent", value: { title: "Membership page", slug: "membership" } },
      { id: "page-constitution", title: "Constitution page", schemaType: "pageContent", value: { title: "Constitution page", slug: "constitution" } },
      { id: "page-contact", title: "Contact page", schemaType: "pageContent", value: { title: "Contact page", slug: "contact" } },
    ],
  },
  document: {
    newDocumentOptions: (options) =>
      options.filter(
        (option) =>
          !singletonTypes.has(option.templateId) &&
          !option.templateId.startsWith("page-"),
      ),
    actions: (previousActions) => [
      PublishNowAction,
      ...previousActions.filter((action) => action.action !== "publish"),
    ],
  },
});
