import Link from "next/link";
import { SiteNavigation } from "@/components/navigation/site-navigation";
import { profile } from "@/data/profile";

export function SiteHeader() {
  return (
    <header className="site-header container-wide">
      <Link href="/" className="site-identity" aria-label={`${profile.name} — home`}>
        <span className="identity-mark" aria-hidden="true">TY.</span>
        <span>{profile.name}<span className="identity-caption">Digital field notes</span></span>
      </Link>
      <SiteNavigation />
    </header>
  );
}