import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SeabedOverview } from "@/components/sections/seabed-overview";
import { StatusLabel } from "@/components/sections/status-label";
import { SoftwareCard } from "@/features/software-matrix/software-card";
import { getCableInspectionStages } from "@/data/applications";
import { homeCopy } from "@/data/home";
import { contentCopy, localizedPath } from "@/data/i18n";
import { getSoftwareModules } from "@/data/software";
import { getLocale, localizedMetadata } from "@/lib/locale";

export async function generateMetadata() {
  const locale = await getLocale();
  const { title, lead } = homeCopy[locale];
  return localizedMetadata(locale, "/", { absolute: `DeepMatrix | ${title}` }, lead);
}

export default async function HomePage() {
  const locale = await getLocale();
  const copy = homeCopy[locale];
  const { applications, research } = contentCopy[locale];
  const stages = getCableInspectionStages(locale);

  return (
    <>
      <section className="hero">
        <div className="site-shell hero__grid">
          <div className="hero__copy">
            <span className="eyebrow">{copy.eyebrow}</span>
            <h1>
              {locale === "zh" ? (
                <>智能，<br />源于<span>水下。</span></>
              ) : (
                <>Intelligence<br />Beneath the <span>Surface.</span></>
              )}
            </h1>
            <p className="hero__lead">{copy.lead}</p>
            <p className="hero__lead">{copy.overview}</p>
            <div className="hero__actions">
              <Link
                href={localizedPath(locale, "/software")}
                className={cn(buttonVariants({ size: "lg" }), "min-h-11 rounded-xl px-5 hover:bg-[var(--brand-blue-hover)]")}
              >
                {copy.software} <ArrowRight size={17} />
              </Link>
              <Link
                href={localizedPath(locale, "/architecture")}
                className={cn(buttonVariants({ size: "lg", variant: "outline" }), "min-h-11 rounded-xl border-border bg-background px-5 text-foreground hover:bg-secondary")}
              >
                {copy.architecture}
              </Link>
            </div>
            <p className="hero__note">{copy.note}</p>
          </div>
          <SeabedOverview copy={copy.seabed} />
        </div>
      </section>

      <section className="page-section">
        <div className="site-shell">
          <div className="section-heading">
            <span className="eyebrow">{copy.capabilities}</span>
            <h2>{copy.capabilitiesTitle}</h2>
            <p>{copy.capabilitiesIntro}</p>
          </div>
          <div className="capability-grid">
            {getSoftwareModules(locale).map((module, index) => (
              <SoftwareCard index={index} key={module.slug} locale={locale} module={module} />
            ))}
          </div>
          <div className="mt-7">
            <Link className="text-link" href={localizedPath(locale, "/software")}>
              {copy.browse} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="page-section bg-ice-blue/35">
        <div className="site-shell">
          <div className="section-heading">
            <span className="eyebrow">{copy.concept}</span>
            <h2>{applications[1]}</h2>
            <p>{copy.conceptIntro}</p>
          </div>
          <div className="application-preview">
            <div className="application-preview__copy">
              <StatusLabel locale={locale} status="planned" />
              <h3>{copy.conceptTitle}</h3>
              <p>{copy.conceptNote}</p>
              <Link className="text-link mt-5" href={localizedPath(locale, "/applications")}>
                {copy.stages} <ArrowRight size={16} />
              </Link>
            </div>
            <ol className="application-preview__steps">
              {stages.map((stage) => (
                <li className="application-step" key={stage.number}>
                  <strong>{stage.title}</strong>
                  <span>{stage.capability}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="site-shell">
          <div className="section-heading">
            <span className="eyebrow">{research[0]}</span>
            <h2>{research[1]}</h2>
            <p>{research[2]}</p>
          </div>
          <Link className="text-link" href={localizedPath(locale, "/research")}>
            {copy.research} <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
