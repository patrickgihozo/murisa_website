export interface NavigationItem {
  label: string;
  href: string;
}

export const mainNavigation: readonly NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Leadership", href: "/leadership" },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "News", href: "/news" },
  { label: "Membership", href: "/membership" },
  { label: "Donate", href: "/donate" },
  { label: "Contact", href: "/contact" },
] as const;
