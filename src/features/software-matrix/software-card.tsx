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
import type { SoftwareCode, SoftwareModule } from "@/types/software";

const icons: Record<SoftwareCode, LucideIcon> = {
  SEAgent: Bot,
  WM: Waves,
  TA: Network,
  RAG: BookOpenText,
  "Edge AI": Cpu,
};

interface SoftwareCardProps {
  module: SoftwareModule;
  index: number;
}

export function SoftwareCard({ module, index }: SoftwareCardProps) {
  const Icon = icons[module.code];

  return (
    <Card className="capability-card">
      <Link
        aria-label={`View ${module.title}: ${module.subtitle}`}
        className="capability-card__link"
        href={`/software/${module.slug}`}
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
          <h2 className="capability-card__title">{module.title}</h2>
          <p className="capability-card__subtitle">{module.subtitle}</p>
          <p className="capability-card__description">{module.description}</p>
          <div className="capability-card__footer">
            <StatusLabel status={module.implementationStatus} />
            <ArrowUpRight aria-hidden="true" className="text-brand-blue" size={18} />
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}
