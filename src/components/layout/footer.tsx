import Link from "next/link";

import { Container } from "@/components/ui/container";
import { mainNavigation } from "@/constants/navigation";
import { SiteLogo } from "@/components/navigation/site-logo";
import { ImigongoBand } from "@/components/common/imigongo-band";

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-surface-muted pt-3">
      <ImigongoBand className="absolute inset-x-0 top-0" />
      <Container className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <SiteLogo />
          <p className="mt-4 max-w-sm text-lg text-foreground-muted">Building community, celebrating Rwandan culture, and supporting student excellence at Makerere University.</p>
        </div>
        <div>
          <h2 className="text-xl font-bold text-foreground">Explore</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-lg">
            {mainNavigation.slice(1).map((item) => (
              <li key={item.href}><Link className="text-foreground-muted hover:text-primary" href={item.href}>{item.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xl font-bold text-foreground">Resources</h2>
          <ul className="mt-4 space-y-2 text-lg">
            <li><Link className="text-foreground-muted hover:text-primary" href="/constitution">Constitution</Link></li>
            <li><a className="text-foreground-muted hover:text-primary" href="mailto:info@murisa.org">info@murisa.org</a></li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-border">
        <Container className="py-5 text-sm text-foreground-muted">© {new Date().getFullYear()} MURISA. All rights reserved.</Container>
      </div>
    </footer>
  );
}
