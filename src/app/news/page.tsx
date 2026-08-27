import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { SectionHeading } from "@/components/common/section-heading";
import { NewsCard } from "@/components/sections/news-card";
import { Container } from "@/components/ui/container";
import { getNews } from "@/sanity/lib/news";
import { getPageContent } from "@/sanity/lib/pages";
export const metadata: Metadata = { title: "News", description: "MURISA announcements, stories, and publications." };
export default async function News() { const [page, articles] = await Promise.all([getPageContent("news"), getNews()]); return <main id="main-content"><PageHeader eyebrow={page.eyebrow} title={page.heading} description={page.introduction}/><section className="py-16 sm:py-24"><Container><SectionHeading title={page.sectionTitle}/><div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{articles.map(x=><NewsCard key={`${x.title}-${x.date}`} article={x}/>)}</div></Container></section></main>; }
