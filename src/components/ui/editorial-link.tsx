import Link from "next/link";
import type { ReactNode } from "react";

export function EditorialLink({
  href, children, primary = false,
}: { href: string; children: ReactNode; primary?: boolean }) {
  return (
    <Link href={href} className={primary ? "editorial-link primary-action" : "editorial-link"}>
      {children}<span aria-hidden="true">↗</span>
    </Link>
  );
}