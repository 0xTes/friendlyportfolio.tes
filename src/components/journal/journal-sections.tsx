import { ArticleList } from "@/components/writing/article-list";
import { CapabilityList } from "@/components/journal/capability-list";
import { ProjectList } from "@/components/projects/project-list";
import { EditorialLink } from "@/components/ui/editorial-link";
import { SectionLabel } from "@/components/ui/section-label";
import { profile } from "@/data/profile";
import { plannedProjects, projects } from "@/data/projects";

export function JournalSections() {
  return (
    <div className="container-wide">
      <section
        id="about"
        className="journal-section"
        aria-labelledby="about-heading"
      >
        <SectionLabel number="01">About</SectionLabel>

        <div className="section-content">
          <h2 id="about-heading">
            Between the idea
            <br />
            and the thing that works.
          </h2>

          <p>{profile.introduction}</p>

          <CapabilityList />

          <EditorialLink href="/about">More about Teslim</EditorialLink>
        </div>
      </section>

      <section
        id="work"
        className="journal-section"
        aria-labelledby="work-heading"
      >
        <SectionLabel number="02">Work</SectionLabel>

        <div className="section-content">
          <div className="section-heading-row">
            <h2 id="work-heading">Ideas put to work.</h2>
            <EditorialLink href="/work">Work index</EditorialLink>
          </div>

          <ProjectList
            projects={projects.filter((project) => project.featured)}
            plannedProjects={plannedProjects}
          />
        </div>
      </section>

      <section
        id="writing"
        className="journal-section"
        aria-labelledby="writing-heading"
      >
        <SectionLabel number="03">Writing</SectionLabel>

        <div className="section-content">
          <div className="section-heading-row">
            <h2 id="writing-heading">Notes from the process.</h2>
            <EditorialLink href="/writing">Writing index</EditorialLink>
          </div>

          <p>{profile.writingDescription}</p>

          <div className="page-body">
            <ArticleList articles={[]} />
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="contact-band"
        aria-labelledby="contact-heading"
      >
        <div>
          <SectionLabel number="04">Contact</SectionLabel>
          <h2 id="contact-heading">Have an interesting problem?</h2>
        </div>

        <EditorialLink href="/contact">Let&apos;s talk about it</EditorialLink>
      </section>
    </div>
  );
}
