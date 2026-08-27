import type { Metadata } from "next";

import { PageHeader } from "@/components/common/page-header";
import { SectionHeading } from "@/components/common/section-heading";
import { LeaderCard } from "@/components/sections/leader-card";
import { LeadershipTree } from "@/components/sections/leadership-tree";
import { Container } from "@/components/ui/container";
import { getLeadership } from "@/sanity/lib/leaders";
import { getPageContent } from "@/sanity/lib/pages";

export const metadata: Metadata = {
  title: "Leadership",
  description: "Meet the MURISA Executive Committee and founders.",
};

export default async function Leadership() {
  const [{ leaders, founders }, page] = await Promise.all([getLeadership(), getPageContent("leadership")]);

  return (
    <main id="main-content">
      <PageHeader
        eyebrow={page.eyebrow}
        title={page.heading}
        description={page.introduction}
      />
      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            title={page.sectionTitle}
            description="Student leaders elected to serve our members and advance the association's mission."
          />
          <LeadershipTree leaders={leaders} />
        </Container>
      </section>
      <section className="bg-surface-muted py-16">
        <Container>
          <SectionHeading title="Our founders" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {founders.map((founder) => (
              <LeaderCard key={founder.name} leader={founder} showRole={false} />
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
