import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { EmptyState } from "@/components/ui/empty-state";

export const metadata: Metadata = { title: "Lab" };

export default function LabPage() {
  return (
    <div className="container-wide">
      <PageHeader number="04" label="Lab / Research log" title="Room to figure things out." description="Experiments, prototypes, and unfinished ideas. The open-ended side of building." />
      <section className="page-body" aria-labelledby="experiments-heading">
        <h2 id="experiments-heading" className="sr-only">Experiments</h2>
        <div className="lab-empty"><EmptyState label="Experiment log" title="An open page for what comes next." description="Experiments will be added as they take shape. No entries have been published here yet." /></div>
      </section>
    </div>
  );
}
