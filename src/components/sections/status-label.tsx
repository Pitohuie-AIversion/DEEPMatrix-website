import type { ImplementationStatus } from "@/types/software";
import { Badge } from "@/components/ui/badge";

const statusLabels: Record<ImplementationStatus, string> = {
  implemented: "Implemented",
  partial: "Partially implemented",
  planned: "Planned",
  unverified: "Unverified",
};

interface StatusLabelProps {
  status: ImplementationStatus;
}

export function StatusLabel({ status }: StatusLabelProps) {
  return (
    <Badge
      className={`status-label status-label--${status}`}
      variant="outline"
    >
      <span aria-hidden="true" className="status-label__dot" />
      {statusLabels[status]}
    </Badge>
  );
}
