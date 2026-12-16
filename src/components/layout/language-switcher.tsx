"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { localeLabels, locales, localizedPath, pageCopy, type Locale } from "@/data/i18n";

function subscribeToLocation(update: () => void) {
  window.addEventListener("hashchange", update);
  window.addEventListener("popstate", update);
  return () => {
    window.removeEventListener("hashchange", update);
    window.removeEventListener("popstate", update);
  };
}

export function LanguageSwitcher({ locale, pathname }: { locale: Locale; pathname: string }) {
  // Keep ordinary links in the static HTML, then include the browser's query and fragment.
  const suffix = useSyncExternalStore(
    subscribeToLocation,
    () => window.location.search + window.location.hash,
    () => "",
  );

  return (
    <nav className="language-switcher" aria-label={pageCopy[locale].language}>
      {locales.map((item) => (
        <Link
          aria-current={locale === item ? "page" : undefined}
          href={localizedPath(item, pathname) + suffix}
          hrefLang={item}
          key={item}
          lang={item}
          onClick={() => {
            document.cookie = `deepmatrix-locale=${item}; Path=/; Max-Age=31536000; SameSite=Lax`;
          }}
        >
          {localeLabels[item]}
        </Link>
      ))}
    </nav>
  );
}
