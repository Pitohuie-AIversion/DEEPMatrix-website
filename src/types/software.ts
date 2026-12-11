export type ImplementationStatus =
  | "implemented"
  | "partial"
  | "planned"
  | "unverified";

export type DemonstrationType =
  | "real"
  | "simulation"
  | "concept"
  | "planned";

export type SoftwareCode = "SEAgent" | "WM" | "TA" | "RAG" | "Edge AI";

export interface SoftwareModule {
  id: string;
  slug: string;
  code: SoftwareCode;
  title: string;
  subtitle: string;
  description: string;
  inputs: string[];
  processing: string[];
  outputs: string[];
  implementationStatus: ImplementationStatus;
  demonstrationType: DemonstrationType;
  visualReference?: string;
  relatedModules: SoftwareCode[];
  evidence: string[];
  contentSource: string;
}
