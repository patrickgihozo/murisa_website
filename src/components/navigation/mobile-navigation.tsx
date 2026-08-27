"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { mainNavigation } from "@/constants/navigation";

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) { if (event.key === "Escape") setIsOpen(false); }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);
  return <div className="xl:hidden">
    <button type="button" className="inline-flex size-12 items-center justify-center rounded-md border border-border text-primary" aria-expanded={isOpen} aria-controls="mobile-menu" aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"} onClick={() => setIsOpen((open) => !open)}>
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2">{isOpen ? <path d="M6 6l12 12M18 6 6 18"/> : <path d="M4 6h16M4 12h16M4 18h16"/>}</svg>
    </button>
    {isOpen && <nav id="mobile-menu" aria-label="Mobile navigation" className="absolute inset-x-0 top-full max-h-[calc(100vh-8rem)] overflow-y-auto border-t border-border bg-surface px-5 py-5 shadow-lg"><ul className="mx-auto grid max-w-7xl gap-1">{mainNavigation.map((item) => {
      const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
      return <li key={item.href}><Link className={`block rounded-md border-l-4 px-3 py-3 text-lg font-semibold ${isActive ? "border-accent bg-primary text-white" : "border-transparent text-foreground hover:bg-surface-muted hover:text-primary"}`} href={item.href} aria-current={isActive ? "page" : undefined} onClick={() => setIsOpen(false)}>{item.label}</Link></li>;
    })}</ul></nav>}
  </div>;
}
