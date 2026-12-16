import { Cpu } from "lucide-react";
import Link from "next/link";
import { PageIntro } from "@/components/sections/page-intro";
import { StatusLabel } from "@/components/sections/status-label";
import { architectureCopy } from "@/data/architecture";
import { contentCopy, localizedPath } from "@/data/i18n";
import { getSoftwareModules } from "@/data/software";
import { getLocale, localizedMetadata } from "@/lib/locale";

export async function generateMetadata() {
  const locale = await getLocale();
  const [eyebrow, , description] = contentCopy[locale].architecture;
  return localizedMetadata(locale, "/architecture", eyebrow, description);
}

export default async function ArchitecturePage() {
  const locale = await getLocale();
  const [eyebrow, title, description] = contentCopy[locale].architecture;
  const { notice, explanation, mapLabel, roles, evidence } = architectureCopy[locale];
  const nodes = getSoftwareModules(locale)
    .filter(({ code }) => code !== "SEAgent")
    .map(({ slug, code, title }) => (
      <Link
        className="architecture-node"
        href={localizedPath(locale, `/software/${slug}`)}
        key={slug}
      >
        <span className="architecture-node__code">
          {code === title ? <Cpu aria-hidden="true" size={17} /> : code}
        </span>
        <span>
          <strong>{title}</strong>
          <span>{roles[code]}</span>
        </span>
      </Link>
    ));

  return (
    <>
      <PageIntro description={description} eyebrow={eyebrow} title={title} />
      <section className="page-section">
        <div className="site-shell">
          <div className="concept-banner mb-6">
            <span aria-hidden="true">i</span>
            <span>
              <strong>{notice}</strong> {explanation}
            </span>
          </div>
          <div role="group" aria-label={mapLabel} className="architecture-map">
            <div className="architecture-map__nodes">{nodes.slice(0, 2)}</div>
            <div aria-hidden="true" className="architecture-connectors">
              ⇄
            </div>
            <Link
              className="architecture-map__center"
              href={localizedPath(locale, "/software/seagent")}
            >
              <strong>SEAgent</strong>
              <span>{roles.SEAgent}</span>
            </Link>
            <div aria-hidden="true" className="architecture-connectors">
              ⇄
            </div>
            <div className="architecture-map__nodes">{nodes.slice(2)}</div>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <StatusLabel locale={locale} status="unverified" />
            <span className="text-sm text-muted-foreground">{evidence}</span>
          </div>
        </div>
      </section>
    </>
  );
}
