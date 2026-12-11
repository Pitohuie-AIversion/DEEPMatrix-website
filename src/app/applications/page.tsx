import type { Metadata } from "next";
import { PageIntro } from "@/components/sections/page-intro";
import { cableInspectionStages } from "@/data/applications";

export const metadata: Metadata = {
  title: "Applications",
  description:
    "A planned conceptual walkthrough for multi-robot subsea cable inspection.",
};

export default function ApplicationsPage() {
  return (
    <>
      <PageIntro
        description="The first planned application is subsea cable inspection. P1 provides a static walkthrough outline only; later work may add a deterministic concept animation."
        eyebrow="Applications"
        title="Autonomous subsea cable inspection."
      />
      <section className="page-section">
        <div className="site-shell">
          <div className="concept-banner mb-7">
            <span aria-hidden="true">i</span>
            <span>
              <strong>Planned conceptual demonstration.</strong> This sequence
              does not control robots and is not a real autonomous decision,
              simulation result, or field operation.
            </span>
          </div>
          <div className="stage-list">
            {cableInspectionStages.map((stage) => (
              <article className="stage-card" key={stage.number}>
                <span className="stage-card__number">{stage.number}</span>
                <h2>{stage.title}</h2>
                <p>{stage.description}</p>
                <p>
                  <strong>{stage.capability}</strong>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
