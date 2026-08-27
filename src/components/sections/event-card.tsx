import { ContentCard } from "@/components/ui/content-card";
import type { Event } from "@/types/content";

export function EventCard({ event }: { event: Event }) {
  return (
    <ContentCard className="flex h-full flex-col">
      <p className="text-sm font-bold text-primary">{event.date}</p>
      <h3 className="mt-2 text-xl font-bold">{event.title}</h3>
      <p className="mt-2 text-sm text-foreground-muted">
        <span className="font-semibold text-foreground">Location:</span> {event.location}
      </p>
      <p className="mt-4 text-foreground-muted">{event.summary}</p>
      <span className="mt-6 w-fit rounded-full bg-primary-muted px-3 py-1 text-xs font-bold text-primary">
        {event.status}
      </span>
    </ContentCard>
  );
}
