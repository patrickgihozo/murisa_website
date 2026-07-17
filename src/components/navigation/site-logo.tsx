import Link from "next/link";
import Image from "next/image";

import { siteConfig } from "@/constants/site";

export function SiteLogo() {
  return (
    <Link className="group flex items-center gap-3" href="/" aria-label="MURISA home">
      <span className="relative size-20 shrink-0 overflow-hidden rounded-full border-2 border-primary/15 bg-white shadow-sm transition-transform group-hover:scale-105 sm:size-24">
        <Image src={siteConfig.logo.src} alt={siteConfig.logo.alt} fill sizes="96px" className="object-contain" priority />
      </span>
      <span className="leading-tight">
        <span className="block text-2xl font-extrabold tracking-wide text-primary">{siteConfig.name}</span>
        <span className="hidden text-base text-foreground-muted sm:block">Makerere University</span>
      </span>
    </Link>
  );
}
