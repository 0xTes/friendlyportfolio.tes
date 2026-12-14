import type { Project } from "@/types/project";

export const projects: Project[] = [];

export const plannedProjects = [
  {
    slug: "ecommerce-catalogue-content-quality-system",
    title: "An ecommerce catalogue content and quality system",
    description:
      "Planned Prompt Engineering project. Unbuilt; no case study or outcomes are available yet.",
    status: "planned",
  },
  {
    slug: "source-grounded-customer-support-system",
    title: "A source-grounded customer support system",
    description:
      "Planned Prompt Engineering project. Unbuilt; no case study or outcomes are available yet.",
    status: "planned",
  },
] as const;

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
