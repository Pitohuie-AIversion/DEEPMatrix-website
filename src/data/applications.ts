import type { Locale } from "@/data/i18n";
import type { SoftwareCode } from "@/types/software";

export interface ApplicationStage {
  number: string;
  title: string;
  description: string;
  capability: SoftwareCode;
}

export const applicationCopy = {
  en: {
    notice: "Planned concept demonstration.",
    explanation: "The stages illustrate a proposed workflow. They do not show actual autonomous decisions, simulation results or field operations.",
    featuredCapability: "Featured capability",
  },
  zh: {
    notice: "规划中的概念演示。",
    explanation: "以下阶段仅说明规划流程，不代表实际的自主决策、仿真结果或现场作业。",
    featuredCapability: "代表能力",
  },
} as const;

const stages = [
  {
    capability: "SEAgent",
    en: { title: "Mission input", description: "The operator specifies the cable section and inspection goals." },
    zh: { title: "任务输入", description: "操作员说明待巡检的电缆区段和巡检目标。" },
  },
  {
    capability: "WM",
    en: { title: "Environmental understanding", description: "The world model would predict how conditions in the inspection area might change." },
    zh: { title: "环境认知", description: "世界模型推演巡检区域内的环境变化。" },
  },
  {
    capability: "TA",
    en: { title: "Task allocation", description: "The plan would assign each robot a task and an area to inspect." },
    zh: { title: "任务分配", description: "作业计划为每台机器人分配任务和巡检区域。" },
  },
  {
    capability: "Edge AI",
    en: { title: "Task execution", description: "Each robot would follow its inspection route and report progress and anomalies." },
    zh: { title: "任务执行", description: "各台机器人沿规划路线巡检，反馈进度和异常情况。" },
  },
  {
    capability: "RAG",
    en: { title: "Results archiving", description: "Inspection records would be archived for review and future missions." },
    zh: { title: "结果归档", description: "将巡检记录归档，供复核和后续作业参考。" },
  },
] as const;

export function getCableInspectionStages(locale: Locale): ApplicationStage[] {
  return stages.map((stage, index) => ({
    number: String(index + 1).padStart(2, "0"),
    capability: stage.capability,
    ...stage[locale],
  }));
}
