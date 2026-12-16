import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteLayout } from "@/components/layout/site-layout";
import { locales } from "@/data/i18n";
import { getLocale } from "@/lib/locale";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const metadata: Metadata = {
  metadataBase: process.env.SITE_URL,
  title: {
    default: "DeepMatrix",
    template: "%s | DeepMatrix",
  },
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  return <SiteLayout locale={await getLocale()}>{children}</SiteLayout>;
}
