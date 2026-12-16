import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/sections/page-intro";
import { StatusLabel } from "@/components/sections/status-label";
import { localizedPath } from "@/data/i18n";
import {
  getRelatedModules,
  getSoftwareLabel,
  getSoftwareModule,
  getSourceLabel,
  softwareModules,
} from "@/data/software";
import { demonstrationLabels, softwareCopy } from "@/data/software-copy";
import { getLocale, localizedMetadata } from "@/lib/locale";

type SoftwareDetailPageProps = PageProps<"/[lang]/software/[slug]">;

export const dynamicParams = false;

export function generateStaticParams() {
  return softwareModules.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: SoftwareDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const capability = getSoftwareModule(slug, locale);
  if (!capability) notFound();

  return localizedMetadata(
    locale,
    `/software/${slug}`,
    capability.title,
    capability.description,
  );
}

export default async function SoftwareDetailPage({
  params,
}: SoftwareDetailPageProps) {
  const { slug } = await params;
  const locale = await getLocale();
  const capability = getSoftwareModule(slug, locale);

  if (!capability) {
    notFound();
  }

  const relatedModules = getRelatedModules(capability, locale);
  const copy = softwareCopy[locale];

  return (
    <>
      <PageIntro
        description={capability.description}
        eyebrow={`${capability.code} · ${copy.overview}`}
        title={capability.title}
      />
      <section className="page-section">
        <div className="site-shell detail-layout">
          <div>
            <section className="detail-panel">
              <h2>{copy.role}</h2>
              <p className="mt-3">{capability.subtitle}</p>
              <p className="mt-3">{copy.scope}</p>
            </section>
            {(["inputs", "processing", "outputs"] as const).map((section) => (
              <section className="detail-panel" key={section}>
                <h2>{copy[section]}</h2>
                <ul>
                  {capability[section].map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <aside className="detail-aside">
            <section className="detail-panel">
              <h2>{copy.status}</h2>
              <div className="mt-3">
                <StatusLabel locale={locale} status={capability.implementationStatus} />
              </div>
              <p className="mt-3">
                {copy.demonstration} ·{" "}
                <strong>{demonstrationLabels[locale][capability.demonstrationType]}</strong>
              </p>
              {capability.implementationStatus === "unverified" && (
                <div className="status-callout mt-4">{copy.unverified}</div>
              )}
            </section>
            <section className="detail-panel">
              <h2>{copy.evidence}</h2>
              {capability.evidence.length > 0 ? (
                <ul>
                  {capability.evidence.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3">{copy.noEvidence}</p>
              )}
              <p className="mt-3 text-xs">
                {copy.source} · {getSourceLabel(capability.contentSource, locale)}
              </p>
            </section>
            <section className="detail-panel">
              <h2>{copy.related}</h2>
              <ul>
                {relatedModules.map((related) => (
                  <li key={related.slug}>
                    <Link
                      className="text-link"
                      href={localizedPath(locale, `/software/${related.slug}`)}
                    >
                      {getSoftwareLabel(related)}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
      </section>
    </>
  );
}
