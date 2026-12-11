import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/sections/page-intro";
import { StatusLabel } from "@/components/sections/status-label";
import { architectureNodes } from "@/data/architecture";

export const metadata: Metadata = {
  title: "Architecture",
  description:
    "A static conceptual overview of the five DeepMatrix capability areas.",
};

export default function ArchitecturePage() {
  return (
    <>
      <PageIntro
        description="The planned architecture places SEAgent at the interaction center, with four specialist capability areas. This page is a static concept, not a verified software call graph."
        eyebrow="System architecture"
        title="One interface. Specialist capabilities."
      />
      <section className="page-section">
        <div className="site-shell">
          <div className="concept-banner mb-6">
            <span aria-hidden="true">i</span>
            <span>
              <strong>Conceptual relationship map.</strong> Links and
              bidirectional collaboration are part of the design plan; runtime
              integrations have not been verified.
            </span>
          </div>
          <div aria-label="Conceptual capability relationship map" className="architecture-map">
            <div className="architecture-map__nodes">
              {architectureNodes.slice(0, 2).map((node) => (
                <Link
                  className="architecture-node"
                  href={`/software/${node.code === "WM" ? "world-model" : "task-allocation"}`}
                  key={node.code}
                >
                  <span className="architecture-node__code">{node.code}</span>
                  <span>
                    <strong>{node.title}</strong>
                    <span>{node.role}</span>
                  </span>
                </Link>
              ))}
            </div>
            <div aria-hidden="true" className="architecture-connectors">
              ⇄
            </div>
            <div className="architecture-map__center">
              <strong>SEAgent</strong>
              <span>Unified interaction · planned central role</span>
            </div>
            <div aria-hidden="true" className="architecture-connectors">
              ⇄
            </div>
            <div className="architecture-map__nodes">
              {architectureNodes.slice(2).map((node) => {
                const slug =
                  node.code === "RAG" ? "knowledge-intelligence" : "edge-ai";

                return (
                  <Link
                    className="architecture-node"
                    href={`/software/${slug}`}
                    key={node.code}
                  >
                    <span className="architecture-node__code">{node.code}</span>
                    <span>
                      <strong>{node.title}</strong>
                      <span>{node.role}</span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <StatusLabel status="unverified" />
            <span className="text-sm text-muted-foreground">
              No system integration evidence is attached to this concept map.
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
