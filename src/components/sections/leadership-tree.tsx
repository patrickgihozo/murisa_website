import Image from "next/image";

import type { Leader } from "@/types/content";

const structure = [
  ["President"],
  ["Vice President", "Speaker"],
  ["Deputy Speaker", "General Secretary", "Finance Secretary / Treasurer"],
  ["Welfare Secretary", "Publicity Secretary", "Deputy Publicity Secretary"],
  ["Project Coordinator", "External Affairs Coordinator", "Mobilizer"],
] as const;

const aliases: Record<string, string[]> = {
  "Finance Secretary / Treasurer": ["Finance Secretary", "Treasurer"],
};

function leaderForRole(leaders: readonly Leader[], role: string) {
  const acceptedRoles = [role, ...(aliases[role] ?? [])];
  return leaders.find((leader) =>
    acceptedRoles.some(
      (acceptedRole) => acceptedRole.toLowerCase() === leader.role.trim().toLowerCase(),
    ),
  );
}

function LeadershipNode({ leader, role }: { leader?: Leader; role: string }) {
  return (
    <article className="leadership-node">
      {leader?.photo ? (
        <div className="relative size-20 shrink-0 overflow-hidden rounded-full border-4 border-white bg-primary-muted shadow-sm">
          <Image
            src={leader.photo}
            alt={`Portrait of ${leader.name}, ${role}`}
            fill
            sizes="80px"
            className="object-cover"
          />
        </div>
      ) : (
        <div className="grid size-20 shrink-0 place-items-center rounded-full border-4 border-white bg-primary-muted text-xl font-bold text-primary shadow-sm" aria-hidden="true">
          {leader?.initials ?? "—"}
        </div>
      )}
      <div className="min-w-0">
        <h3 className="font-bold leading-tight text-foreground">
          {leader?.name ?? "Position vacant"}
        </h3>
        <p className="mt-1 text-sm font-semibold leading-snug text-primary">{role}</p>
        {leader && (leader.course || leader.yearOfStudy) && (
          <p className="mt-1 text-xs font-medium leading-snug text-foreground-muted">
            {[leader.course, leader.yearOfStudy].filter(Boolean).join(" · ")}
          </p>
        )}
      </div>
    </article>
  );
}

export function LeadershipTree({ leaders }: { leaders: readonly Leader[] }) {
  return (
    <div className="leadership-tree" aria-label="MURISA leadership structure">
      {structure.map((level, index) => (
        <div
          className="leadership-level"
          data-level={index + 1}
          key={level.join("-")}
        >
          {level.map((role) => (
            <LeadershipNode key={role} role={role} leader={leaderForRole(leaders, role)} />
          ))}
        </div>
      ))}
    </div>
  );
}
