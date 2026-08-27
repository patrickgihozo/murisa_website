import type { Metadata } from "next";

import { PageHeader } from "@/components/common/page-header";
import { SectionHeading } from "@/components/common/section-heading";
import { EventCard } from "@/components/sections/event-card";
import { Container } from "@/components/ui/container";
import { getEvents } from "@/sanity/lib/events";
import { getPageContent } from "@/sanity/lib/pages";

export const metadata: Metadata = {
  title: "Events",
  description: "Explore upcoming and past MURISA events.",
};

export default async function Events() {
  const [events, page] = await Promise.all([getEvents(), getPageContent("events")]);
  const upcoming = events.filter((event) => event.status === "Upcoming");
  const past = events.filter((event) => event.status === "Past").reverse();

  return (
    <main id="main-content">
      <PageHeader
        eyebrow={page.eyebrow}
        title={page.heading}
        description={page.introduction}
      />
      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading title={page.sectionTitle} />
          {upcoming.length > 0 ? (
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {upcoming.map((event) => (
                <EventCard key={`${event.title}-${event.date}`} event={event} />
              ))}
            </div>
          ) : (
            <p className="mt-8 text-foreground-muted">No upcoming events have been announced yet.</p>
          )}
        </Container>
      </section>
      <section className="bg-surface-muted py-16">
        <Container>
          <SectionHeading title="Past events" />
          {past.length > 0 ? (
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {past.map((event) => (
                <EventCard key={`${event.title}-${event.date}`} event={event} />
              ))}
            </div>
          ) : (
            <p className="mt-8 text-foreground-muted">No past events have been added yet.</p>
          )}
        </Container>
      </section>
    </main>
  );
}
