import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { ArticleList } from "@/components/writing/article-list";
import { profile } from "@/data/profile";

export const metadata: Metadata = { title: "Writing" };

export default function WritingPage() {
  return (
    <div className="container-wide">
      <PageHeader number="05" label="Writing / Field notes" title="Notes from the process." description={profile.writingDescription} />
      <section className="page-body" aria-labelledby="writing-heading">
        <h2 id="writing-heading" className="sr-only">Writing archive</h2>
        <ArticleList articles={[]} />
      </section>
    </div>
  );
}