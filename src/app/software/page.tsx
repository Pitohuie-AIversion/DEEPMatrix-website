import type { Metadata } from "next";
import { PageIntro } from "@/components/sections/page-intro";
import { SoftwareCard } from "@/features/software-matrix/software-card";
import { softwareModules } from "@/data/software";

export const metadata: Metadata = {
  title: "Software Matrix",
  description:
    "Explore the five planned capability areas in the DeepMatrix ecosystem.",
};

export default function SoftwarePage() {
  return (
    <>
      <PageIntro
        description="Five script-led capability areas describe the intended ecosystem. Their current implementation status has not yet been independently verified."
        eyebrow="Software matrix"
        title="Five capabilities. One connected system."
      />
      <section className="page-section">
        <div className="site-shell">
          <div className="capability-grid capability-grid--all">
            {softwareModules.map((module, index) => (
              <SoftwareCard index={index} key={module.slug} module={module} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
