import { PageIntro } from "@/components/sections/page-intro";
import { contentCopy } from "@/data/i18n";
import { researchCopy } from "@/data/research";
import { getLocale, localizedMetadata } from "@/lib/locale";

export async function generateMetadata() {
  const locale = await getLocale();
  const [eyebrow, , description] = contentCopy[locale].research;
  return localizedMetadata(locale, "/research", eyebrow, description);
}

export default async function ResearchPage() {
  const locale = await getLocale();
  const [eyebrow, title, description] = contentCopy[locale].research;
  const { categories, empty } = researchCopy[locale];

  return (
    <>
      <PageIntro description={description} eyebrow={eyebrow} title={title} />
      <section className="page-section">
        <div className="site-shell">
          <div className="research-grid">
            {categories.map((category) => (
              <article className="research-category" key={category.title}>
                <h2>{category.title}</h2>
                <p>{category.description}</p>
              </article>
            ))}
          </div>
          <p className="empty-state mt-6">{empty}</p>
        </div>
      </section>
    </>
  );
}
