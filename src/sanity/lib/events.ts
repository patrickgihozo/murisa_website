import { events as fallbackEvents } from "@/constants/content";
import { isSanityConfigured } from "@/sanity/env";
import { sanityClient } from "@/sanity/lib/client";
import type { Event } from "@/types/content";

type SanityEvent = {
  _id: string;
  title: string;
  startsAt: string;
  location?: string;
  summary?: string;
  status: "Upcoming" | "Past";
};

const eventsQuery = `*[_type == "event"] | order(startsAt asc) {
  _id,
  title,
  startsAt,
  location,
  summary,
  status
}`;

const eventDateFormatter = new Intl.DateTimeFormat("en-UG", {
  dateStyle: "long",
  timeZone: "Africa/Kampala",
});

function toEvent(document: SanityEvent): Event {
  return {
    title: document.title,
    date: eventDateFormatter.format(new Date(document.startsAt)),
    location: document.location?.trim() || "Location to be announced",
    summary: document.summary?.trim() || "More information will be shared soon.",
    status: document.status,
  };
}

export async function getEvents(): Promise<readonly Event[]> {
  if (!isSanityConfigured) return fallbackEvents;

  try {
    const documents = await sanityClient.fetch<SanityEvent[]>(
      eventsQuery,
      {},
      { next: { revalidate: 60 } },
    );

    return documents.length > 0 ? documents.map(toEvent) : fallbackEvents;
  } catch {
    return fallbackEvents;
  }
}
