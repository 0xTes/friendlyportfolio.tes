import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { SectionLabel } from "@/components/ui/section-label";
import { CapabilityList } from "@/components/journal/capability-list";
import { profile } from "@/data/profile";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="container-wide">
      <PageHeader number="01" label="Profile" title="A builder, across disciplines." description={profile.introduction} />
      <section className="journal-section" aria-labelledby="approach-heading">
        <SectionLabel>Working approach</SectionLabel>
        <div className="section-content reading-width">
          <h2 id="approach-heading">Think it through.<br /><em>Then make it work.</em></h2>
          <p>{profile.statement}</p>
          <div className="prose-section">
            <p>A useful starting point: understand the problem, make the idea clear, and connect the parts. Design, development, and strategy are different ways into the same question.</p>
            <p>This notebook makes room for the work and the thinking around it — decisions, experiments, and lessons from the process.</p>
          </div>
          <h2 className="sr-only">Guiding principles</h2>
          <ol className="principle-list">
            <li><div><h3>Start with the question.</h3><p>Understand what needs to change before choosing what to build.</p></div></li>
            <li><div><h3>Connect the parts.</h3><p>Consider how the interface, message, technology, and business fit together.</p></div></li>
            <li><div><h3>Make it useful.</h3><p>Keep the people using the system at the centre of the work.</p></div></li>
          </ol>
        </div>
      </section>
      <section className="journal-section" aria-labelledby="practice-heading">
        <SectionLabel>The practice</SectionLabel>
        <div className="section-content"><h2 id="practice-heading">One practice.<br />Several ways of thinking.</h2><CapabilityList /></div>
      </section>
    </div>
  );
}