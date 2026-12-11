import type { ImplementationStatus } from "@/types/software";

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
    <span className={`status-label status-label--${status}`}>
      <span aria-hidden="true" className="status-label__dot" />
      {statusLabels[status]}
    </span>
  );
}
