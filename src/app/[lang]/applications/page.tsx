import { PageIntro } from "@/components/sections/page-intro";
import { applicationCopy, getCableInspectionStages } from "@/data/applications";
import { contentCopy } from "@/data/i18n";
import { getLocale, localizedMetadata } from "@/lib/locale";

export async function generateMetadata() {
  const locale = await getLocale();
  const [eyebrow, , description] = contentCopy[locale].applications;
  return localizedMetadata(locale, "/applications", eyebrow, description);
}

export default async function ApplicationsPage() {
  const locale = await getLocale();
  const [eyebrow, title, description] = contentCopy[locale].applications;
  const { notice, explanation, featuredCapability } = applicationCopy[locale];

  return (
    <>
      <PageIntro description={description} eyebrow={eyebrow} title={title} />
      <section className="page-section">
        <div className="site-shell">
          <div className="concept-banner mb-7">
            <span aria-hidden="true">i</span>
            <span>
              <strong>{notice}</strong> {explanation}
            </span>
          </div>
          <div className="stage-list">
            {getCableInspectionStages(locale).map((stage) => (
              <article className="stage-card" key={stage.number}>
                <span className="stage-card__number">{stage.number}</span>
                <h2>{stage.title}</h2>
                <p>{stage.description}</p>
                <p className="stage-card__capability">
                  {featuredCapability}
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
