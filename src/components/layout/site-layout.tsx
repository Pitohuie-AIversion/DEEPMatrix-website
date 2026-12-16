import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { pageCopy, type Locale } from "@/data/i18n";

interface SiteLayoutProps {
  locale: Locale;
  children: ReactNode;
  missing?: boolean;
}

export function SiteLayout({ locale, children, missing }: SiteLayoutProps) {
  return (
    <html lang={locale} className="h-full antialiased" data-scroll-behavior="smooth">
      <body className="flex min-h-full flex-col">
        <a className="sr-only focus:not-sr-only" href="#main-content">
          {pageCopy[locale].skip}
        </a>
        <SiteHeader locale={locale} missing={missing} />
        <main className="site-main" id="main-content">
          {children}
        </main>
        <SiteFooter locale={locale} />
      </body>
    </html>
  );
}
