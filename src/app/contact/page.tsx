import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { EditorialLink } from "@/components/ui/editorial-link";
import { SectionLabel } from "@/components/ui/section-label";
import { profile } from "@/data/profile";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="container-wide">
      <PageHeader number="06" label="Contact / An open question" title="Have an interesting problem?" description="A clear brief, a rough idea, or a question worth exploring." />
      <section className="journal-section" aria-labelledby="conversation-heading">
        <SectionLabel>Possible starting points</SectionLabel>
        <div className="section-content">
          <h2 id="conversation-heading">What are you thinking about?</h2>
          <ul className="contact-topics"><li>Web project.</li><li>Brand problem.</li><li>Business system.</li><li>Product idea.</li><li><em>Something unusual.</em></li></ul>
          {profile.email ? <EditorialLink href={`mailto:${profile.email}`}>{profile.email}</EditorialLink> : <p className="contact-note">Direct contact details will be added here soon.</p>}
        </div>
      </section>
    </div>
  );
}