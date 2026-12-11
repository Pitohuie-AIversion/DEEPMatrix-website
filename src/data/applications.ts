import type { SoftwareCode } from "@/types/software";

export interface ApplicationStage {
  number: string;
  title: string;
  description: string;
  capability: SoftwareCode;
}

export const cableInspectionStages: ApplicationStage[] = [
  {
    number: "01",
    title: "Task intent",
    description: "A user describes an inspection objective.",
    capability: "SEAgent",
  },
  {
    number: "02",
    title: "Environment",
    description: "Relevant environment and target areas are represented.",
    capability: "WM",
  },
  {
    number: "03",
    title: "Allocation",
    description: "Robots and subtasks are matched in a planned workflow.",
    capability: "TA",
  },
  {
    number: "04",
    title: "Execution",
    description: "A conceptual sequence depicts local robot actions.",
    capability: "Edge AI",
  },
  {
    number: "05",
    title: "Knowledge",
    description: "Findings are organized for review and future reference.",
    capability: "RAG",
  },
];
