import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/common/page-header";
import { SectionHeading } from "@/components/common/section-heading";
import { ContentCard } from "@/components/ui/content-card";
import { Container } from "@/components/ui/container";
import { getPageContent } from "@/sanity/lib/pages";
export const metadata: Metadata = { title: "Membership", description: "Discover the benefits of joining MURISA and how to become a member." };
export default async function Membership() { const page=await getPageContent("membership"); return <main id="main-content"><PageHeader eyebrow={page.eyebrow} title={page.heading} description={page.introduction}/><section className="py-16 sm:py-24"><Container><SectionHeading title={page.sectionTitle}/><div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{page.benefits?.map((x,i)=><ContentCard key={x.title}><span className="grid size-10 place-items-center rounded-full bg-primary-muted font-bold text-primary">{i+1}</span><h3 className="mt-5 text-xl font-bold">{x.title}</h3><p className="mt-3 text-foreground-muted">{x.text}</p></ContentCard>)}</div></Container></section><section className="bg-surface-muted py-16"><Container className="grid gap-10 lg:grid-cols-2"><div><SectionHeading title={page.eligibilityHeading || "Who can join?"}/><p className="body-large mt-5">{page.eligibilityText}</p></div><div><SectionHeading title={page.joinHeading || "How to join"}/><ol className="mt-6 space-y-4">{page.joinSteps?.map((step,index)=><li key={step.title}><strong>{index+1}. {step.title}</strong> {step.text}</li>)}</ol><Link className="button button-primary mt-8" href="/contact">{page.joinButton}</Link></div></Container></section></main>; }
