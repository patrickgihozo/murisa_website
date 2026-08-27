import type { StructureResolver } from "sanity/structure";

const pages = [
  { id: "page-home", title: "Home page", template: "page-home" },
  { id: "page-about", title: "About page", template: "page-about" },
  { id: "page-leadership", title: "Leadership page", template: "page-leadership" },
  { id: "page-events", title: "Events page", template: "page-events" },
  { id: "page-gallery", title: "Gallery page", template: "page-gallery" },
  { id: "page-news", title: "News page", template: "page-news" },
  { id: "page-membership", title: "Membership page", template: "page-membership" },
  { id: "page-constitution", title: "Constitution page", template: "page-constitution" },
  { id: "page-contact", title: "Contact page", template: "page-contact" },
] as const;

export const websiteStructure: StructureResolver = (S) =>
  S.list()
    .title("Edit the MURISA website")
    .items([
      S.listItem()
        .title("Website settings")
        .child(
          S.document()
            .schemaType("siteSettings")
            .documentId("site-settings")
            .title("Website settings"),
        ),
      S.listItem()
        .title("Pages")
        .child(
          S.list()
            .title("Choose a page to edit")
            .items(
              pages.map((page) =>
                S.listItem()
                  .id(page.id)
                  .title(page.title)
                  .child(
                    S.document()
                      .schemaType("pageContent")
                      .documentId(page.id)
                      .initialValueTemplate(page.template)
                      .title(page.title),
                  ),
              ),
            ),
        ),
      S.divider(),
      S.listItem()
        .title("Leadership")
        .child(
          S.list()
            .title("Leadership")
            .items([
              S.documentTypeListItem("leader").title("Executive Committee"),
              S.documentTypeListItem("founder").title("Founders"),
            ]),
        ),
      S.documentTypeListItem("event").title("Events"),
      S.documentTypeListItem("newsArticle").title("News and announcements"),
      S.documentTypeListItem("galleryAlbum").title("Photo gallery"),
      S.divider(),
      S.listItem()
        .title("Donations")
        .child(
          S.document()
            .schemaType("donationSettings")
            .documentId("donation-settings")
            .title("Donation settings"),
        ),
      S.listItem()
        .title("Contact information")
        .child(
          S.document()
            .schemaType("contactDetails")
            .documentId("contact-details")
            .title("Contact information"),
        ),
    ]);
