import { PageIntro } from "@/components/sections/page-intro";
import { contentCopy } from "@/data/i18n";
import { getSoftwareModules } from "@/data/software";
import { SoftwareCard } from "@/features/software-matrix/software-card";
import { getLocale, localizedMetadata } from "@/lib/locale";

export async function generateMetadata() {
  const locale = await getLocale();
  const [title, , description] = contentCopy[locale].software;
  return localizedMetadata(locale, "/software", title, description);
}

export default async function SoftwarePage() {
  const locale = await getLocale();
  const [eyebrow, title, description] = contentCopy[locale].software;

  return (
    <>
      <PageIntro description={description} eyebrow={eyebrow} title={title} />
      <section className="page-section">
        <div className="site-shell">
          <div className="capability-grid capability-grid--all">
            {getSoftwareModules(locale).map((module, index) => (
              <SoftwareCard index={index} key={module.slug} locale={locale} module={module} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
