"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNavigation } from "@/constants/navigation";

function isCurrentPath(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function DesktopNavigation() {
  const pathname = usePathname();
  return <nav className="hidden xl:block" aria-label="Main navigation"><ul className="flex items-center gap-1">{mainNavigation.map((item) => {
    const isActive = isCurrentPath(pathname, item.href);
    return <li key={item.href}><Link className={`relative rounded-lg px-2 py-2.5 text-lg font-semibold ${isActive ? "bg-primary text-white shadow-sm" : "text-foreground-muted hover:bg-surface-muted hover:text-primary"}`} href={item.href} aria-current={isActive ? "page" : undefined}>{item.label}{isActive && <span className="absolute inset-x-3 -bottom-1 h-1 rounded-full bg-accent" aria-hidden="true"/>}</Link></li>;
  })}</ul></nav>;
}
