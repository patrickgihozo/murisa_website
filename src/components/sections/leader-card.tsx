import Image from "next/image";

import type { Leader } from "@/types/content";
import { ContentCard } from "@/components/ui/content-card";

export function LeaderCard({ leader, showRole = true }: { leader: Leader; showRole?: boolean }) {
  return (
    <ContentCard className="overflow-hidden p-0 text-center">
      {leader.photo ? (
        <div className="relative aspect-square w-full bg-primary-muted">
          <Image
            src={leader.photo}
            alt={`Portrait of ${leader.name}, ${leader.role}`}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      ) : (
        <div className="mx-auto mt-6 grid size-24 place-items-center rounded-full bg-primary-muted text-2xl font-bold text-primary" aria-hidden="true">
          {leader.initials}
        </div>
      )}
      <div className="p-6">
        <h3 className="text-xl font-bold">{leader.name}</h3>
        {showRole && <p className="mt-1 font-semibold text-primary">{leader.role}</p>}
        {(leader.course || leader.yearOfStudy) && (
          <p className="mt-2 text-sm font-medium leading-6 text-foreground-muted">
            {[leader.course, leader.yearOfStudy].filter(Boolean).join(" · ")}
          </p>
        )}
        <p className="mt-4 text-base leading-7 text-foreground-muted">{leader.bio}</p>
      </div>
    </ContentCard>
  );
}
