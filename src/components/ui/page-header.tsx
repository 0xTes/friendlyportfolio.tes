import { SectionLabel } from "@/components/ui/section-label";

export function PageHeader({ number, label, title, description }: {
  number: string; label: string; title: string; description: string;
}) {
  return (
    <header className="page-header">
      <SectionLabel number={number}>{label}</SectionLabel>
      <h1>{title}</h1>
      <p className="page-description">{description}</p>
    </header>
  );
}