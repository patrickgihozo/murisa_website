"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

import { mainNavigation } from "@/constants/navigation";

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="xl:hidden">
      <button
        type="button"
        className="inline-flex size-11 items-center justify-center rounded-md border border-border text-primary"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className="text-2xl leading-none" aria-hidden="true">{isOpen ? "×" : "☰"}</span>
      </button>
      {isOpen && (
        <nav id="mobile-menu" aria-label="Mobile navigation" className="absolute inset-x-0 top-full border-t border-border bg-surface px-5 py-5 shadow-lg">
          <ul className="mx-auto grid max-w-7xl gap-1">
            {mainNavigation.map((item) => {
              const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return <li key={item.href}>
                <Link className={`block rounded-md border-l-4 px-3 py-3 text-lg font-semibold ${isActive ? "border-accent bg-primary text-white" : "border-transparent text-foreground hover:bg-surface-muted hover:text-primary"}`} href={item.href} onClick={() => setIsOpen(false)} aria-current={isActive ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>;
            })}
          </ul>
        </nav>
      )}
    </div>
  );
}
