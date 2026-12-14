import { PageHeader } from "@/components/ui/page-header";
import { EditorialLink } from "@/components/ui/editorial-link";
import type { Project } from "@/types/project";

export function ProjectDetails({ project }: { project: Project }) {
  return (
    <article className="container-wide">
      <PageHeader number="02" label="Case study" title={project.title} description={project.summary} />
      <dl className="metadata-list">
        <div><dt>Year</dt><dd>{project.year}</dd></div>
        <div><dt>Status</dt><dd>{project.status.replace("-", " ")}</dd></div>
        {project.roles.length > 0 && <div><dt>Roles</dt><dd>{project.roles.join(", ")}</dd></div>}
        {project.technologies.length > 0 && <div><dt>Technologies</dt><dd>{project.technologies.join(", ")}</dd></div>}
      </dl>
      <div className="flex flex-wrap gap-8 py-8">
        {project.externalUrl && <EditorialLink href={project.externalUrl}>Visit project</EditorialLink>}
        {project.repositoryUrl && <EditorialLink href={project.repositoryUrl}>View repository</EditorialLink>}
        <EditorialLink href="/work">Back to work</EditorialLink>
      </div>
    </article>
  );
}