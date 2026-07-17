import type { Leader } from "@/types/content";
import { ContentCard } from "@/components/ui/content-card";

export function LeaderCard({ leader }: { leader: Leader }) {
  return <ContentCard className="text-center"><div className="mx-auto grid size-24 place-items-center rounded-full bg-primary-muted text-2xl font-bold text-primary" aria-hidden="true">{leader.initials}</div><h3 className="mt-5 text-xl font-bold">{leader.name}</h3><p className="mt-1 font-semibold text-primary">{leader.role}</p><p className="mt-4 text-sm leading-6 text-foreground-muted">{leader.bio}</p></ContentCard>;
}
