import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { ProjectList } from "@/components/projects/project-list";
import { plannedProjects, projects } from "@/data/projects";

export const metadata: Metadata = { title: "Work" };

export default function WorkPage() {
  return (
    <div className="container-wide">
      <PageHeader number="02" label="Work / Case study archive" title="Ideas put to work." description="A place for digital products, brand systems, and the decisions that shape them." />
      <section className="page-body" aria-labelledby="projects-heading">
        <h2 id="projects-heading" className="sr-only">Project case studies</h2>
        <ProjectList projects={projects} plannedProjects={plannedProjects} />
      </section>
    </div>
  );
}
