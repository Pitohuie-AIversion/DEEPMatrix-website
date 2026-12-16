import Link from "next/link";
import { localizedPath, pageCopy, type Locale } from "@/data/i18n";

export function SiteFooter({ locale }: { locale: Locale }) {
  const copy = pageCopy[locale];
  return (
    <footer className="site-footer">
      <div className="site-shell site-footer__inner">
        <p>
          <strong>DeepMatrix</strong>
          <br />
          {copy.tagline}
        </p>
        <p>{copy.disclosure}</p>
        <Link className="text-link" href={localizedPath(locale, "/about")}>
          {copy.about}
        </Link>
      </div>
    </footer>
  );
}
