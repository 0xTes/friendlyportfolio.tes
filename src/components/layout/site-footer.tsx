import Link from "next/link";
import { profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="site-footer container-wide">
      <div><Link href="/" className="footer-name">{profile.name}</Link><p className="annotation">Design · Technology · Systems</p></div>
      <p className="annotation">Digital field notes<br />{profile.edition} / {profile.editionYear}</p>
      <p className="annotation">© {new Date().getFullYear()} {profile.name}</p>
    </footer>
  );
}