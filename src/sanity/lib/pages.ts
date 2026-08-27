import { isSanityConfigured } from "@/sanity/env";
import { sanityClient } from "@/sanity/lib/client";

export type PageSlug = "home" | "about" | "leadership" | "events" | "gallery" | "news" | "membership" | "constitution" | "contact";
export type TextItem = { title: string; text: string };

export type PageContent = {
  eyebrow: string; heading: string; introduction: string; sectionTitle: string; seoDescription: string;
  heroTagline?: string; heroPrimaryButton?: string; heroSecondaryButton?: string; welcomeHeading?: string; welcomeText?: string; welcomeLinkText?: string; motto?: string; newsHeading?: string; ctaHeading?: string; ctaText?: string; ctaButton?: string;
  storyHeading?: string; storyParagraphs?: string[]; visionHeading?: string; visionText?: string; missionHeading?: string; missionText?: string; objectives?: string[]; values?: string[];
  benefits?: TextItem[]; eligibilityHeading?: string; eligibilityText?: string; joinHeading?: string; joinSteps?: TextItem[]; joinButton?: string;
  documentHeading?: string; documentText?: string; constitutionUrl?: string;
};

const defaults: Record<PageSlug, PageContent> = {
  home: { eyebrow: "", heading: "Rwandan students thriving together at Makerere University", introduction: "MURISA brings students together, celebrates our heritage, and creates opportunities for academic, professional, and personal growth.", sectionTitle: "", seoDescription: "The official website of MURISA.", heroTagline: "Community · Culture · Excellence", heroPrimaryButton: "Become a member", heroSecondaryButton: "Discover MURISA", welcomeHeading: "A home away from home", welcomeText: "We connect Rwandan students through mentorship, cultural exchange, service, and shared experiences. Together, we prepare members to lead with purpose.", welcomeLinkText: "Learn about our association", motto: "Unity in diversity. Excellence through community.", newsHeading: "Latest updates", ctaHeading: "Ready to find your community?", ctaText: "Join MURISA and make your Makerere experience even richer.", ctaButton: "Join MURISA" },
  about: { eyebrow: "Who we are", heading: "United by heritage, driven by purpose", introduction: "Learn about the community, principles, and ambitions behind MURISA.", sectionTitle: "", seoDescription: "Learn about MURISA's history, mission, vision, objectives, and values.", storyHeading: "Our story", storyParagraphs: ["MURISA was formed by Rwandan students who recognised the value of a supportive community while studying away from home. It has grown into a platform for belonging, leadership, cultural exchange, and service.", "Today, the association welcomes students across disciplines and works closely with alumni, university partners, and friends of Rwanda."], visionHeading: "An empowered student community", visionText: "A united and thriving community of Rwandan students equipped to contribute meaningfully to society.", missionHeading: "Connect, support, and inspire", missionText: "To foster belonging, promote academic excellence, celebrate culture, and develop responsible leaders.", objectives: ["Support students throughout university life", "Promote Rwandan culture and positive identity", "Create academic and professional opportunities", "Serve the wider university and local community"], values: ["Unity", "Integrity", "Excellence", "Service", "Cultural pride"] },
  leadership: { eyebrow: "Our people", heading: "Leadership grounded in service", introduction: "Meet the students and founders who guide MURISA's work and community.", sectionTitle: "Executive Committee", seoDescription: "Meet the MURISA Executive Committee and founders." },
  events: { eyebrow: "Gather with us", heading: "Events that connect and inspire", introduction: "From cultural celebrations to career conversations, discover what is happening in our community.", sectionTitle: "Upcoming events", seoDescription: "Explore upcoming and past MURISA events." },
  gallery: { eyebrow: "Moments together", heading: "Our community in pictures", introduction: "Explore highlights from MURISA events, service projects, and celebrations.", sectionTitle: "Gallery albums", seoDescription: "Photos from the MURISA community." },
  news: { eyebrow: "Stay informed", heading: "News and publications", introduction: "Association announcements, student perspectives, and stories from the MURISA community.", sectionTitle: "Latest updates", seoDescription: "MURISA announcements, stories, and publications." },
  membership: { eyebrow: "Join the community", heading: "Your MURISA journey starts here", introduction: "Membership connects you to people, experiences, and opportunities that enrich university life.", sectionTitle: "Why become a member?", seoDescription: "Discover the benefits of joining MURISA and how to become a member.", benefits: [{ title: "Belonging", text: "Build friendships and find a supportive community throughout university life." }, { title: "Development", text: "Access mentorship, leadership opportunities, workshops, and alumni connections." }, { title: "Culture", text: "Celebrate Rwandan identity and share our heritage across the university." }, { title: "Service", text: "Contribute your talents through meaningful community initiatives." }], eligibilityHeading: "Who can join?", eligibilityText: "Membership is open to Rwandan students enrolled at Makerere University. Friends, alumni, and partners may participate in selected activities and support the association.", joinHeading: "How to join", joinSteps: [{ title: "Get in touch.", text: "Send us your name, programme, and year of study." }, { title: "Meet the community.", text: "Attend an orientation or upcoming gathering." }, { title: "Complete registration.", text: "The executive team will guide you through the current membership process." }], joinButton: "Start your membership" },
  constitution: { eyebrow: "Governance", heading: "MURISA Constitution", introduction: "The principles, structures, and responsibilities that guide our association.", sectionTitle: "", seoDescription: "Read and download the MURISA constitution.", documentHeading: "Constitution document", documentText: "The approved PDF will be available here once the official document is provided." },
  contact: { eyebrow: "Get in touch", heading: "We would love to hear from you", introduction: "Questions about membership, partnerships, or an upcoming activity? Reach out to our team.", sectionTitle: "Contact information", seoDescription: "Contact MURISA at Makerere University." },
};

const query = `*[_type == "pageContent" && slug == $slug][0]{..., "constitutionUrl": constitutionFile.asset->url}`;

export async function getPageContent(slug: PageSlug): Promise<PageContent> {
  const fallback = defaults[slug];
  if (!isSanityConfigured) return fallback;
  try {
    const document = await sanityClient.fetch<Record<string, unknown> | null>(query, { slug }, { next: { revalidate: 60 } });
    if (!document) return fallback;
    const definedValues = Object.fromEntries(
      Object.entries(document).filter(([, value]) => {
        if (value === null || value === undefined || value === "") return false;
        if (Array.isArray(value) && value.length === 0) return false;
        return true;
      }),
    );
    const merged = { ...fallback, ...definedValues } as PageContent;
    if (slug === "home") merged.newsHeading = "Latest updates";
    return merged;
  } catch {
    return fallback;
  }
}
