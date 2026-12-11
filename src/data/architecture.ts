import type { SoftwareCode } from "@/types/software";

export const architectureNodes: {
  code: SoftwareCode;
  title: string;
  role: string;
}[] = [
  { code: "WM", title: "World Model", role: "Environment understanding" },
  { code: "TA", title: "Task Allocation", role: "Fleet coordination" },
  {
    code: "RAG",
    title: "Knowledge Intelligence",
    role: "Knowledge and maintenance",
  },
  { code: "Edge AI", title: "Edge AI", role: "Onboard perception and action" },
];
