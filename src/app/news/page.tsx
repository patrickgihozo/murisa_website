import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { SectionHeading } from "@/components/common/section-heading";
import { NewsCard } from "@/components/sections/news-card";
import { Container } from "@/components/ui/container";
import { news } from "@/constants/content";
export const metadata:Metadata={title:"News",description:"MURISA announcements, stories, and publications."};
export default function News(){return <main id="main-content"><PageHeader eyebrow="Stay informed" title="News and publications" description="Association announcements, student perspectives, and stories from the MURISA community."/><section className="py-16 sm:py-24"><Container><SectionHeading title="Latest updates"/><div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{news.map(x=><NewsCard key={x.title} article={x}/>)}</div></Container></section></main>}
