import { siteConfig } from "@/constants/site";
import { isSanityConfigured } from "@/sanity/env";
import { sanityClient } from "@/sanity/lib/client";
import { urlForImage } from "@/sanity/lib/image";

export type WebsiteSettings = { name: string; fullName: string; description: string; email: string; phone: string; address: string; footerText: string; logo: { src: string; alt: string } };
export type ContactInformation = { email: string; phone: string; address: string; mapUrl?: string; facebook?: string; instagram?: string; x?: string };

const fallback: WebsiteSettings = { name: siteConfig.name, fullName: siteConfig.fullName, description: siteConfig.description, email: siteConfig.email, phone: siteConfig.phone, address: siteConfig.address, footerText: "Building community, celebrating Rwandan culture, and supporting student excellence at Makerere University.", logo: siteConfig.logo };

export async function getWebsiteSettings(): Promise<WebsiteSettings> {
  if (!isSanityConfigured) return fallback;
  try {
    const data = await sanityClient.fetch<{ associationName?: string; shortName?: string; description?: string; email?: string; phone?: string; address?: string; footerText?: string; logo?: Parameters<typeof urlForImage>[0] & { alt?: string } } | null>(`*[_type == "siteSettings"][0]`, {}, { next: { revalidate: 60 } });
    if (!data) return fallback;
    return { name: data.shortName || fallback.name, fullName: fallback.fullName, description: data.description || fallback.description, email: data.email || fallback.email, phone: data.phone || fallback.phone, address: data.address || fallback.address, footerText: data.footerText || fallback.footerText, logo: data.logo ? { src: urlForImage(data.logo).width(400).height(400).fit("max").url(), alt: data.logo.alt || `${data.shortName || fallback.name} logo` } : fallback.logo };
  } catch { return fallback; }
}

export async function getContactInformation(): Promise<ContactInformation> {
  const settings = await getWebsiteSettings();
  const contactFallback = { email: settings.email, phone: settings.phone, address: settings.address };
  if (!isSanityConfigured) return contactFallback;
  try {
    const data = await sanityClient.fetch<ContactInformation | null>(`*[_type == "contactDetails"][0]`, {}, { next: { revalidate: 60 } });
    return data ? { ...contactFallback, ...data } : contactFallback;
  } catch { return contactFallback; }
}
