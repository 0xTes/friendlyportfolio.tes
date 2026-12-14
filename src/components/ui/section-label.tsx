import type { ReactNode } from "react";

export function SectionLabel({ number, children }: { number?: string; children: ReactNode }) {
  return (
    <p className="section-label">
      {number && <span className="section-number">{number} / </span>}
      {children}
    </p>
  );
}