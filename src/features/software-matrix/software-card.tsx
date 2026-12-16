import {
  ArrowUpRight,
  BookOpenText,
  Bot,
  Cpu,
  Network,
  Waves,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { StatusLabel } from "@/components/sections/status-label";
import { localizedPath, type Locale } from "@/data/i18n";
import { getSoftwareLabel } from "@/data/software";
import type { SoftwareCode, SoftwareModule } from "@/types/software";

const icons: Record<SoftwareCode, LucideIcon> = {
  SEAgent: Bot,
  WM: Waves,
  TA: Network,
  RAG: BookOpenText,
  "Edge AI": Cpu,
};

interface SoftwareCardProps {
  locale: Locale;
  module: SoftwareModule;
  index: number;
}

export function SoftwareCard({ locale, module, index }: SoftwareCardProps) {
  const Icon = icons[module.code];
  const label = getSoftwareLabel(module);

  return (
    <Card className="capability-card">
      <Link
        aria-label={
          locale === "zh"
            ? `查看 ${label} · ${module.subtitle}`
            : `View ${label} · ${module.subtitle}`
        }
        className="capability-card__link"
        href={localizedPath(locale, `/software/${module.slug}`)}
      >
        <CardContent className="flex h-full flex-col p-5">
          <div className="capability-card__top">
            <span aria-hidden="true" className="capability-card__icon">
              <Icon size={20} strokeWidth={1.8} />
            </span>
            <span className="capability-card__code">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <h2 className="capability-card__title">{label}</h2>
          <p className="capability-card__subtitle">{module.subtitle}</p>
          <p className="capability-card__description">{module.description}</p>
          <div className="capability-card__footer">
            <StatusLabel locale={locale} status={module.implementationStatus} />
            <ArrowUpRight aria-hidden="true" className="text-brand-blue" size={18} />
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}
