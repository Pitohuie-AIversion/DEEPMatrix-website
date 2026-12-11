import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/sections/page-intro";
import { StatusLabel } from "@/components/sections/status-label";
import { getRelatedModules, getSoftwareModule, softwareModules } from "@/data/software";

interface SoftwareDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return softwareModules.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: SoftwareDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const capability = getSoftwareModule(slug);

  return capability
    ? {
        title: capability.title,
        description: capability.description,
      }
    : {};
}

export default async function SoftwareDetailPage({
  params,
}: SoftwareDetailPageProps) {
  const { slug } = await params;
  const capability = getSoftwareModule(slug);

  if (!capability) {
    notFound();
  }

  const relatedModules = getRelatedModules(capability);

  return (
    <>
      <PageIntro
        description={capability.description}
        eyebrow={`${capability.code} · Capability overview`}
        title={capability.title}
      />
      <section className="page-section">
        <div className="site-shell detail-layout">
          <div>
            <section className="detail-panel">
              <h2>Intended role</h2>
              <p className="mt-3">{capability.subtitle}</p>
              <p className="mt-3">
                This description follows the project script and defines planned
                scope. It is not evidence that the capability has been
                implemented.
              </p>
            </section>
            <section className="detail-panel">
              <h2>Inputs</h2>
              <ul>
                {capability.inputs.map((input) => (
                  <li key={input}>{input}</li>
                ))}
              </ul>
            </section>
            <section className="detail-panel">
              <h2>Planned processing</h2>
              <ul>
                {capability.processing.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </section>
            <section className="detail-panel">
              <h2>Intended outputs</h2>
              <ul>
                {capability.outputs.map((output) => (
                  <li key={output}>{output}</li>
                ))}
              </ul>
            </section>
          </div>
          <aside className="detail-aside">
            <section className="detail-panel">
              <h2>Current status</h2>
              <div className="mt-3">
                <StatusLabel status={capability.implementationStatus} />
              </div>
              <p className="mt-3">
                Demonstration: <strong>{capability.demonstrationType}</strong>
              </p>
              <div className="status-callout mt-4">
                No implementation evidence has been provided for this capability.
                Its status is therefore marked unverified.
              </div>
            </section>
            <section className="detail-panel">
              <h2>Evidence</h2>
              {capability.evidence.length > 0 ? (
                <ul>
                  {capability.evidence.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3">
                  No verified implementation evidence is currently attached.
                </p>
              )}
              <p className="mt-3 text-xs">
                Content source: {capability.contentSource}
              </p>
            </section>
            <section className="detail-panel">
              <h2>Related capabilities</h2>
              <ul>
                {relatedModules.map((related) => (
                  <li key={related.slug}>
                    <Link
                      className="text-link"
                      href={`/software/${related.slug}`}
                    >
                      {related.code} · {related.title}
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
