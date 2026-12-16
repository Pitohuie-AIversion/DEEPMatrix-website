import type { ImplementationStatus } from "@/types/software";
import { Badge } from "@/components/ui/badge";
import type { Locale } from "@/data/i18n";
import { statusLabels } from "@/data/software-copy";

interface StatusLabelProps {
  locale: Locale;
  status: ImplementationStatus;
}

export function StatusLabel({ locale, status }: StatusLabelProps) {
  return (
    <Badge
      className={`status-label status-label--${status}`}
      variant="outline"
    >
      <span aria-hidden="true" className="status-label__dot" />
      {statusLabels[locale][status]}
    </Badge>
  );
}
