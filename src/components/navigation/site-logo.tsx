import Image from "next/image";
import Link from "next/link";

import type { WebsiteSettings } from "@/sanity/lib/settings";

export function SiteLogo({ settings }: { settings: WebsiteSettings }) {
  return (
    <Link className="group flex items-center gap-3" href="/" aria-label={`${settings.name} home`}>
      <span className="relative size-20 shrink-0 overflow-hidden rounded-full border-2 border-primary/15 bg-white shadow-sm transition-transform group-hover:scale-105 sm:size-24">
        <Image src={settings.logo.src} alt={settings.logo.alt} fill sizes="96px" className="object-contain" priority />
      </span>
      <span className="leading-tight">
        <span className="block text-2xl font-extrabold tracking-wide text-primary">{settings.name}</span>
        <span className="hidden max-w-64 text-sm leading-snug text-foreground-muted sm:block">
          {settings.fullName}
        </span>
      </span>
    </Link>
  );
}
