export interface Project {
  slug: string;
  title: string;
  summary: string;
  year: number;
  status: "planned" | "in-progress" | "completed" | "archived";
  roles: string[];
  technologies: string[];
  featured: boolean;
  externalUrl?: string;
  repositoryUrl?: string;
  image?: string;
}

export interface PlannedProject {
  slug: string;
  title: string;
  description: string;
  status: "planned";
}
