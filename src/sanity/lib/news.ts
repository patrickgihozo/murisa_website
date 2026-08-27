import { news as fallbackNews } from "@/constants/content";
import { isSanityConfigured } from "@/sanity/env";
import { sanityClient } from "@/sanity/lib/client";
import { urlForImage } from "@/sanity/lib/image";
import type { NewsArticle } from "@/types/content";

type SanityArticle = {
  title: string;
  category: "Announcement" | "Publication";
  publishedAt?: string;
  excerpt?: string;
  coverImage?: Parameters<typeof urlForImage>[0] & { alt?: string };
};

const query = `*[_type == "newsArticle"] | order(publishedAt desc) {title, category, publishedAt, excerpt, coverImage}`;
const formatter = new Intl.DateTimeFormat("en-UG", { dateStyle: "long", timeZone: "Africa/Kampala" });

export async function getNews(): Promise<readonly NewsArticle[]> {
  if (!isSanityConfigured) return fallbackNews;
  try {
    const documents = await sanityClient.fetch<SanityArticle[]>(query, {}, { next: { revalidate: 60 } });
    if (!documents.length) return fallbackNews;
    return documents.map((article) => ({
      title: article.title,
      category: article.category,
      date: article.publishedAt ? formatter.format(new Date(article.publishedAt)) : "Date not provided",
      excerpt: article.excerpt?.trim() || "Read the latest update from MURISA.",
      image: article.coverImage ? urlForImage(article.coverImage).width(900).height(560).fit("crop").url() : undefined,
      imageAlt: article.coverImage?.alt,
    }));
  } catch {
    return fallbackNews;
  }
}
