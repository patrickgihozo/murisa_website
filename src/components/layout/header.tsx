import { Container } from "@/components/ui/container";
import { DesktopNavigation } from "@/components/navigation/desktop-navigation";
import { MobileNavigation } from "@/components/navigation/mobile-navigation";
import { SiteLogo } from "@/components/navigation/site-logo";
import { getWebsiteSettings } from "@/sanity/lib/settings";

export async function Header() {
  const settings = await getWebsiteSettings();
  return <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur"><Container className="flex h-32 items-center justify-between gap-4"><SiteLogo settings={settings}/><DesktopNavigation/><MobileNavigation/></Container></header>;
}
