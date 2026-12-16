"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SiteLayout } from "@/components/layout/site-layout";
import { buttonVariants } from "@/components/ui/button";
import { isLocale, localizedPath, pageCopy } from "@/data/i18n";
import { cn } from "@/lib/utils";

export function MissingPage() {
  const prefix = usePathname().split("/")[1];
  const locale = isLocale(prefix) ? prefix : "en";
  const copy = pageCopy[locale];

  return (
    <SiteLayout locale={locale} missing>
      <title>{`${copy.notFound} | DeepMatrix`}</title>
      <div className="site-shell not-found">
        <span className="eyebrow">{copy.notFound}</span>
        <h1>{copy.missingHeading}</h1>
        <p>{copy.missingHelp}</p>
        <Link
          href={localizedPath(locale, "/")}
          className={cn(buttonVariants({ size: "lg" }), "mt-6 min-h-11 rounded-xl px-5 hover:bg-[var(--brand-blue-hover)]")}
        >
          {copy.back}
        </Link>
      </div>
    </SiteLayout>
  );
}
