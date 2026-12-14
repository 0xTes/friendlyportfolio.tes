import { EditorialLink } from "@/components/ui/editorial-link";
import { EmptyState } from "@/components/ui/empty-state";
import type { PlannedProject, Project } from "@/types/project";

export function ProjectList({
  projects,
  plannedProjects = [],
}: {
  projects: readonly Project[];
  plannedProjects?: readonly PlannedProject[];
}) {
  return (
    <>
      {projects.length === 0 ? (
        <EmptyState
          label="Case study archive"
          title="Case studies are being documented."
          description="Delivered work will appear here with its scope, decisions, and supporting evidence."
        />
      ) : (
        <ul className="project-list">
          {projects.map((project) => (
            <li key={project.slug} className="project-preview">
              <p className="annotation">
                {project.year} / {project.status.replace("-", " ")}
              </p>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <EditorialLink href={`/work/${encodeURIComponent(project.slug)}`}>
                View {project.title}
              </EditorialLink>
            </li>
          ))}
        </ul>
      )}

      {plannedProjects.length > 0 && (
        <section
          className="planned-projects"
          aria-labelledby="planned-projects-heading"
        >
          <p className="annotation">Planned / unbuilt</p>
          <h2 id="planned-projects-heading" className="sr-only">
            Planned and unbuilt projects
          </h2>
          <ol className="planned-project-list">
            {plannedProjects.map((project) => (
              <li key={project.slug}>
                <p className="annotation">{project.status}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </li>
            ))}
          </ol>
        </section>
      )}
    </>
  );
}
