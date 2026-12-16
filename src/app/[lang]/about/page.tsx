import Link from "next/link";
import { PageIntro } from "@/components/sections/page-intro";
import { aboutCopy } from "@/data/about";
import { contentCopy, localizedPath } from "@/data/i18n";
import { getSoftwareLabel, getSoftwareModules } from "@/data/software";
import { getLocale, localizedMetadata } from "@/lib/locale";

export async function generateMetadata() {
  const locale = await getLocale();
  const [eyebrow, , description] = contentCopy[locale].about;
  return localizedMetadata(locale, "/about", { absolute: eyebrow }, description);
}

export default async function AboutPage() {
  const locale = await getLocale();
  const [eyebrow, title, description] = contentCopy[locale].about;
  const { paragraphs, mapTitle } = aboutCopy[locale];

  return (
    <>
      <PageIntro description={description} eyebrow={eyebrow} title={title} />
      <section className="page-section">
        <div className="site-shell about-grid">
          <div className="about-copy">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <aside className="detail-panel">
            <h2>{mapTitle}</h2>
            <ul>
              {getSoftwareModules(locale).map((module) => (
                <li key={module.slug}>
                  <Link
                    className="text-link"
                    href={localizedPath(locale, `/software/${module.slug}`)}
                  >
                    {getSoftwareLabel(module)}
                  </Link>
                  <span className="block">{module.subtitle}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
