import type { Metadata } from "next";
import { PageIntro } from "@/components/sections/page-intro";
import { researchCategories } from "@/data/research";

export const metadata: Metadata = {
  title: "Research & Results",
  description:
    "Verified DeepMatrix software, simulation, experiment, patent, and publication records.",
};

export default function ResearchPage() {
  return (
    <>
      <PageIntro
        description="Research and engineering results will be published with verifiable sources, dates, status, and related capabilities."
        eyebrow="Research & results"
        title="Evidence before claims."
      />
      <section className="page-section">
        <div className="site-shell">
          <div className="research-grid">
            {researchCategories.map((category) => (
              <article className="research-category" key={category.title}>
                <h2>{category.title}</h2>
                <p>{category.description}</p>
              </article>
            ))}
          </div>
          <p className="empty-state mt-6">
            No individual research records are included yet. Entries will be
            added only when source documents and publication details have been
            verified.
          </p>
        </div>
      </section>
    </>
  );
}
