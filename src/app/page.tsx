import Link from "next/link";
import { ImigongoBand } from "@/components/common/imigongo-band";
import { ImigongoMotif } from "@/components/common/imigongo-motif";
import { SectionHeading } from "@/components/common/section-heading";
import { NewsCard } from "@/components/sections/news-card";
import { Container } from "@/components/ui/container";
import { news } from "@/constants/content";

export default function Home() {
  return <main id="main-content" className="home-page flex-1">
    <section className="relative isolate overflow-hidden bg-primary py-24 text-white sm:py-32">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_top_right,var(--color-primary-light),transparent_45%)] opacity-70" />
      <ImigongoMotif className="absolute -right-20 top-6 -z-10 size-64 rotate-12 opacity-25 sm:right-4 sm:size-80 lg:right-16" />
      <ImigongoMotif className="absolute -bottom-20 left-1/2 -z-10 hidden size-56 opacity-15 lg:block" variant="steps" tone="yellow" />
      <Container><div className="max-w-3xl"><p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-accent">Community · Culture · Excellence</p><h1 className="text-balance text-4xl font-bold tracking-tight sm:text-6xl">Rwandan students thriving together at Makerere University</h1><p className="mt-6 max-w-2xl text-xl leading-9 text-primary-muted">MURISA brings students together, celebrates our heritage, and creates opportunities for academic, professional, and personal growth.</p><div className="mt-9 flex flex-col gap-3 sm:flex-row"><Link className="button button-accent" href="/membership">Become a member</Link><Link className="button button-outline-light" href="/about">Discover MURISA</Link></div></div></Container>
      <ImigongoBand className="absolute inset-x-0 bottom-0" />
    </section>
    <section className="py-16 sm:py-24"><Container className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center"><div><SectionHeading eyebrow="Welcome to MURISA" title="A home away from home" description="We connect Rwandan students through mentorship, cultural exchange, service, and shared experiences. Together, we prepare members to lead with purpose."/><Link className="text-link mt-6 inline-flex" href="/about">Learn about our association <span aria-hidden>→</span></Link></div><div className="relative isolate overflow-hidden rounded-2xl border border-border bg-surface-muted p-10"><ImigongoMotif className="absolute -bottom-10 -right-8 -z-10 size-40 rotate-12 opacity-15" tone="blue"/><p className="text-5xl font-bold text-primary">MURISA</p><p className="mt-3 text-lg font-medium text-foreground-muted">Unity in diversity. Excellence through community.</p></div></Container></section>
    <section className="py-16 sm:py-24"><Container><SectionHeading eyebrow="Updates" title="Latest news"/><div className="mt-10 grid gap-6 md:grid-cols-3">{news.map(article => <NewsCard key={article.title} article={article}/>)}</div></Container></section>
    <section className="relative isolate overflow-hidden bg-secondary py-16 text-white"><ImigongoMotif className="absolute -left-12 -top-16 -z-10 size-48 opacity-20" variant="steps" tone="yellow"/><ImigongoMotif className="absolute -bottom-20 right-8 -z-10 size-48 opacity-15" tone="green"/><Container className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center"><div><h2 className="text-3xl font-bold">Ready to find your community?</h2><p className="mt-2 text-white/75">Join MURISA and make your Makerere experience even richer.</p></div><Link className="button button-accent" href="/membership">Join MURISA</Link></Container></section>
  </main>;
}
