import { isSanityConfigured } from "@/sanity/env";
import { sanityClient } from "@/sanity/lib/client";
import { siteConfig } from "@/constants/site";

export type DonationMethod = {
  _key?: string;
  name: string;
  accountName: string;
  accountNumber: string;
  provider?: string;
  instructions?: string;
};

export type DonationSettings = {
  enabled: boolean;
  heading: string;
  introduction: string;
  usageNote?: string;
  methods: DonationMethod[];
  paymentLink?: string;
  contactEmail?: string;
};

const fallback: DonationSettings = {
  enabled: false,
  heading: "Support the MURISA community",
  introduction:
    "Your contribution helps us support students, celebrate our culture, and deliver meaningful community initiatives.",
  usageNote:
    "To support MURISA at this time, please contact the association. The team will provide verified guidance directly.",
  methods: [],
  contactEmail: siteConfig.email,
};

export async function getDonationSettings(): Promise<DonationSettings> {
  if (!isSanityConfigured) return fallback;

  try {
    const data = await sanityClient.fetch<Partial<DonationSettings> | null>(
      `*[_type == "donationSettings" && _id == "donation-settings"][0]{
        enabled, heading, introduction, usageNote,
        methods[]{_key, name, accountName, accountNumber, provider, instructions},
        paymentLink, contactEmail
      }`,
      {},
      { next: { revalidate: 60 } },
    );

    if (!data) return fallback;

    return {
      ...fallback,
      ...data,
      enabled: data.enabled === true,
      methods: Array.isArray(data.methods) ? data.methods : [],
    };
  } catch (error) {
    console.error("Unable to load published Sanity donation settings:", error);
    return fallback;
  }
}
