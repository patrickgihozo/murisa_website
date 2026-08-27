import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { SectionHeading } from "@/components/common/section-heading";
import { GalleryCard } from "@/components/sections/gallery-card";
import { Container } from "@/components/ui/container";
import { getGalleryAlbums } from "@/sanity/lib/gallery";
import { getPageContent } from "@/sanity/lib/pages";
export const metadata: Metadata = { title: "Gallery", description: "Photos from the MURISA community." };
export default async function Gallery() { const [page, albums] = await Promise.all([getPageContent("gallery"), getGalleryAlbums()]); return <main id="main-content"><PageHeader eyebrow={page.eyebrow} title={page.heading} description={page.introduction}/><section className="py-16 sm:py-24"><Container><SectionHeading title={page.sectionTitle}/><div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{albums.map(x=><GalleryCard key={x.title} album={x}/>)}</div></Container></section></main>; }
