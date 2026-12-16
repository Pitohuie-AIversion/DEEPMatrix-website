import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { isLocale, localizedPath, type Locale } from "@/data/i18n";

export async function getLocale(): Promise<Locale> {
  const locale = await lang();
  if (!isLocale(locale)) notFound();
  return locale;
}

export function localizedMetadata(
  locale: Locale,
  path: string,
  title: Metadata["title"],
  description: string,
): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: localizedPath(locale, path),
      languages: {
        en: localizedPath("en", path),
        zh: localizedPath("zh", path),
      },
    },
  };
}
