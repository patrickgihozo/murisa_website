import type { Leader } from "@/types/content";
import { founders as fallbackFounders, leaders as fallbackLeaders } from "@/constants/content";
import { isSanityConfigured } from "@/sanity/env";
import { sanityClient } from "@/sanity/lib/client";
import { urlForImage } from "@/sanity/lib/image";

type SanityPerson = {
  _id: string;
  name: string;
  role?: string;
  course?: string;
  yearOfStudy?: string;
  biography?: string;
  photo?: Parameters<typeof urlForImage>[0] & { asset?: unknown };
};

type LeadershipResult = {
  leaders: SanityPerson[];
  founders: SanityPerson[];
  legacyFounders: SanityPerson[];
};

const query = `{
  "leaders": *[_type == "leader" && (!defined(group) || group == "Executive Committee")] | order(order asc, name asc) {_id, name, role, course, yearOfStudy, biography, photo},
  "founders": *[_type == "founder"] | order(order asc, name asc) {_id, name, biography, photo},
  "legacyFounders": *[_type == "leader" && group == "Founder"] | order(order asc, name asc) {_id, name, biography, photo}
}`;

function initialsFor(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("");
}

function toLeader(document: SanityPerson, founder = false): Leader {
  const hasPhotoAsset = Boolean(document.photo?.asset);

  return {
    name: document.name,
    role: founder ? "Founder" : document.role || "Executive Committee",
    bio: document.biography?.trim() || (founder ? "MURISA Founder" : "MURISA Executive Committee member"),
    initials: initialsFor(document.name),
    course: document.course?.trim() || undefined,
    yearOfStudy: document.yearOfStudy?.trim() || undefined,
    photo: hasPhotoAsset
      ? urlForImage(document.photo!).width(800).height(800).fit("crop").url()
      : undefined,
  };
}

export async function getLeadership() {
  if (!isSanityConfigured) return { leaders: fallbackLeaders, founders: fallbackFounders };
  try {
    const result = await sanityClient.fetch<LeadershipResult>(query, {}, { next: { revalidate: 60 } });
    const cmsLeaders = result.leaders.map((person) => toLeader(person));
    const cmsFounders = [...result.founders, ...result.legacyFounders].map((person) => toLeader(person, true));
    return {
      leaders: cmsLeaders.length ? cmsLeaders : fallbackLeaders,
      founders: cmsFounders.length ? cmsFounders : fallbackFounders,
    };
  } catch (error) {
    console.error("Unable to load published Sanity leadership content:", error);
    return { leaders: fallbackLeaders, founders: fallbackFounders };
  }
}
