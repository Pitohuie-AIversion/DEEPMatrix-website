import type { Locale } from "@/data/i18n";
import type { DemonstrationType, ImplementationStatus } from "@/types/software";

export const statusLabels: Record<Locale, Record<ImplementationStatus, string>> = {
  en: {
    implemented: "Implemented",
    partial: "Partially implemented",
    planned: "Planned",
    unverified: "Unverified",
  },
  zh: {
    implemented: "已实现",
    partial: "部分实现",
    planned: "规划中",
    unverified: "未经核验",
  },
};

export const demonstrationLabels: Record<Locale, Record<DemonstrationType, string>> = {
  en: {
    real: "Real-robot demonstration",
    simulation: "Simulation",
    concept: "Concept demonstration",
    planned: "Planned",
  },
  zh: { real: "实机演示", simulation: "仿真演示", concept: "概念演示", planned: "规划中" },
};

export const softwareCopy = {
  en: {
    overview: "Capability overview",
    role: "Intended role",
    scope: "The project script outlines the planned scope. Implementation requires separate verification.",
    inputs: "Inputs",
    processing: "Planned processing",
    outputs: "Intended outputs",
    status: "Implementation status",
    demonstration: "Demonstration",
    unverified: "This capability remains unverified until supporting evidence is available.",
    evidence: "Evidence",
    noEvidence: "No verified implementation evidence is currently attached.",
    source: "Content source",
    related: "Related capabilities",
  },
  zh: {
    overview: "能力概览",
    role: "能力定位",
    scope: "此处根据项目脚本说明规划范围，实际实现情况仍需单独核验。",
    inputs: "输入信息",
    processing: "规划处理流程",
    outputs: "预期输出",
    status: "实现状态",
    demonstration: "演示",
    unverified: "在获得佐证材料前，这项能力的实现状态标记为未经核验。",
    evidence: "实现证据",
    noEvidence: "目前尚无经核验的实现证据。",
    source: "内容来源",
    related: "相关能力",
  },
} as const;
