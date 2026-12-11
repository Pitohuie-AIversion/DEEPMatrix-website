import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ScenePlaceholder } from "@/components/sections/scene-placeholder";
import { SoftwareCard } from "@/features/software-matrix/software-card";
import { cableInspectionStages } from "@/data/applications";
import { softwareModules } from "@/data/software";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="site-shell hero__grid">
          <div className="hero__copy">
            <span className="eyebrow">Underwater robotics intelligence ecosystem</span>
            <h1>
              Intelligence
              <br />
              Beneath the <span>Surface.</span>
            </h1>
            <p className="hero__lead">
              An Integrated Software Ecosystem for Intelligent Underwater
              Robotic Systems.
            </p>
            <p className="hero__lead">
              从理解任务、认知海洋环境，到协同多类机器人并沉淀作业知识，
              探索面向水下长期作业的智能软件体系。
            </p>
            <div className="hero__actions">
              <Button
                className="min-h-11 rounded-xl px-5 hover:bg-[var(--brand-blue-hover)]"
                nativeButton={false}
                render={<Link href="/software" />}
                size="lg"
              >
                Explore capabilities <ArrowRight size={17} />
              </Button>
              <Button
                className="min-h-11 rounded-xl border-border bg-background px-5 text-foreground hover:bg-secondary"
                nativeButton={false}
                render={<Link href="/applications" />}
                size="lg"
                variant="outline"
              >
                View application concept
              </Button>
            </div>
            <p className="hero__note">
              Static P1 foundation · capability implementation status is
              unverified
            </p>
          </div>
          <ScenePlaceholder />
        </div>
      </section>

      <section className="page-section">
        <div className="site-shell">
          <div className="section-heading">
            <span className="eyebrow">Five connected capabilities</span>
            <h2>One ecosystem, from mission intent to onboard action.</h2>
            <p>
              Five script-led capability areas form the information architecture.
              Descriptions express intended scope, not verified implementation.
            </p>
          </div>
          <div className="capability-grid">
            {softwareModules.map((module, index) => (
              <SoftwareCard index={index} key={module.slug} module={module} />
            ))}
          </div>
          <div className="mt-7">
            <Link className="text-link" href="/software">
              Browse the software matrix <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="page-section bg-ice-blue/35">
        <div className="site-shell">
          <div className="section-heading">
            <span className="eyebrow">Application concept</span>
            <h2>Autonomous subsea cable inspection.</h2>
            <p>
              A planned, deterministic concept walkthrough will show how the
              five capabilities relate to a cable-inspection task.
            </p>
          </div>
          <div className="application-preview">
            <div className="application-preview__copy">
              <span className="status-label status-label--planned">
                <span aria-hidden="true" className="status-label__dot" />
                Planned concept
              </span>
              <h3>From a task request to a reviewable record.</h3>
              <p>
                This sequence is a presentation plan. It does not represent live
                autonomous decisions, a deployed robot system, or measured
                operational results.
              </p>
              <Link className="text-link mt-5" href="/applications">
                See the five stages <ArrowRight size={16} />
              </Link>
            </div>
            <div
              aria-label={cableInspectionStages
                .map((stage) => stage.title)
                .join(" then ")}
              className="application-preview__steps"
              role="img"
            >
              {cableInspectionStages.map((stage) => (
                <div className="application-step" key={stage.number}>
                  <strong>{stage.title}</strong>
                  <span>{stage.capability}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="site-shell">
          <div className="section-heading">
            <span className="eyebrow">Research &amp; results</span>
            <h2>Evidence before claims.</h2>
            <p>
              The results page is ready for verified software, experiments,
              simulations, patents, and publications when source material is
              available.
            </p>
          </div>
          <Link className="text-link" href="/research">
            Open research and results <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
