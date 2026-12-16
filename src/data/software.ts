import type { Locale } from "@/data/i18n";
import type { SoftwareCode, SoftwareModule } from "@/types/software";

const scriptSource = "DeepMatrix网站脚本1.0.docx";

export function getSourceLabel(source: string, locale: Locale): string {
  return locale === "en" && source === scriptSource
    ? "DeepMatrix website script v1.0 (Chinese)"
    : source;
}

export const softwareModules: SoftwareModule[] = [
  {
    id: "seagent",
    slug: "seagent",
    code: "SEAgent",
    title: "SEAgent",
    subtitle: "水下多智能体决策中枢",
    description:
      "面向复杂水下作业意图的统一交互入口，规划中涵盖需求澄清、任务分解、专业能力调用、执行反馈与关键节点人工审核。",
    inputs: ["自然语言、语音或多模态作业意图", "机器人状态与任务反馈"],
    processing: ["收集并澄清任务信息", "分解任务并评估可行性", "协调专业能力并反馈决策"],
    outputs: ["统一任务决策", "任务进度与异常反馈", "需要人工审核的关键节点"],
    implementationStatus: "unverified",
    demonstrationType: "planned",
    relatedModules: ["WM", "TA", "RAG", "Edge AI"],
    evidence: [],
    contentSource: scriptSource,
  },
  {
    id: "world-model",
    slug: "world-model",
    code: "WM",
    title: "世界模型",
    subtitle: "水下世界模型",
    description:
      "规划中的世界模型将结合多模态观测、机器人状态和物理条件，推演不同控制动作下环境和机器人状态的变化，辅助评估作业风险。",
    inputs: ["多模态环境观测", "机器人状态与候选控制动作", "物理环境条件"],
    processing: ["构建环境动态认知", "推演可能的环境与机器人状态", "评估潜在作业风险"],
    outputs: ["环境状态表达", "未来状态推演", "风险与作业窗口参考"],
    implementationStatus: "unverified",
    demonstrationType: "planned",
    relatedModules: ["SEAgent", "TA", "Edge AI"],
    evidence: [],
    contentSource: scriptSource,
  },
  {
    id: "task-allocation",
    slug: "task-allocation",
    code: "TA",
    title: "任务分配",
    subtitle: "多智能体任务分配与协同决策",
    description:
      "规划中面向多目标和任务依赖关系，综合机器人能力、位置、能源、时间窗口和环境条件形成集群作业方案，并支持变化后的重新评估。",
    inputs: ["任务目标与依赖关系", "机器人能力、位置与剩余能源", "时间窗口和环境条件"],
    processing: ["拆解整体任务", "匹配机器人能力与资源约束", "根据变化调整分配和执行顺序"],
    outputs: ["机器人任务分配", "协同执行顺序", "动态调整方案"],
    implementationStatus: "unverified",
    demonstrationType: "planned",
    relatedModules: ["SEAgent", "WM", "Edge AI"],
    evidence: [],
    contentSource: scriptSource,
  },
  {
    id: "knowledge-intelligence",
    slug: "knowledge-intelligence",
    code: "RAG",
    title: "知识智能",
    subtitle: "水下知识资产与智能运维",
    description:
      "DeepMatrix 用 RAG 标识“知识智能”这项能力。RAG 指检索增强生成。按规划，系统将管理设备资料，根据检索到的手册和维修记录生成运维建议，并注明来源。",
    inputs: ["产品资料与零部件参数", "操作手册、维修记录与故障案例", "作业规范和专家经验"],
    processing: ["整理设备全生命周期的知识资产", "检索并关联设备、故障与维护信息", "根据检索结果生成注明来源的回答"],
    outputs: ["专业问题解答", "故障辅助诊断与维护建议", "可积累的作业知识"],
    implementationStatus: "unverified",
    demonstrationType: "planned",
    relatedModules: ["SEAgent", "TA", "Edge AI"],
    evidence: [],
    contentSource: scriptSource,
  },
  {
    id: "edge-ai",
    slug: "edge-ai",
    code: "Edge AI",
    title: "端侧智能",
    subtitle: "端侧具身智能",
    description:
      "规划中由机器人本体的智能计算与控制系统处理现场感知、局部规划和动作执行，并在既定任务授权与安全边界内应对弱通信。",
    inputs: ["视觉、声呐、惯性导航和多普勒测速数据", "上层任务目标", "机器人本体状态"],
    processing: ["环境感知与目标识别", "局部路径规划、避障与运动控制", "按安全边界处理通信中断"],
    outputs: ["机器人局部动作", "环境与任务状态反馈", "异常处置或安全保护状态"],
    implementationStatus: "unverified",
    demonstrationType: "planned",
    relatedModules: ["SEAgent", "WM", "TA", "RAG"],
    evidence: [],
    contentSource: scriptSource,
  },
];

type ModuleCopy = Pick<
  SoftwareModule,
  "title" | "subtitle" | "description" | "inputs" | "processing" | "outputs"
>;

const englishCopy: Record<SoftwareCode, ModuleCopy> = {
  SEAgent: {
    title: "SEAgent",
    subtitle: "Decision hub for underwater multi-agent systems",
    description:
      "SEAgent would give operators a single place to clarify mission goals, break down tasks, coordinate specialist capabilities and review key decisions.",
    inputs: [
      "Mission requests in text, speech or a combination of formats",
      "Robot status and mission feedback",
    ],
    processing: [
      "Gather mission details and clarify requirements",
      "Break down tasks and assess feasibility",
      "Coordinate specialist capabilities and report decisions",
    ],
    outputs: [
      "A unified mission decision",
      "Progress updates and exception reports",
      "Key decisions requiring human review",
    ],
  },
  WM: {
    title: "World Model",
    subtitle: "World model for underwater environments",
    description:
      "The model would use sensor data, robot states and physical conditions to predict how different actions might affect the robot and its surroundings, helping operators assess risk.",
    inputs: [
      "Observations from multiple sensors",
      "Robot states and candidate control actions",
      "Physical conditions in the environment",
    ],
    processing: [
      "Model how the environment changes",
      "Predict possible environmental and robot states",
      "Assess potential mission risks",
    ],
    outputs: [
      "A representation of current conditions",
      "Projections of future states",
      "Risk estimates and possible operating windows",
    ],
  },
  TA: {
    title: "Task Allocation",
    subtitle: "Multi-agent task allocation and collaborative decision-making",
    description:
      "The system would match tasks to robots based on task dependencies, robot capabilities, location, energy, timing and environmental conditions. It could reassess the plan as conditions change.",
    inputs: [
      "Mission objectives and task dependencies",
      "Robot capabilities, locations and remaining energy",
      "Time windows and environmental conditions",
    ],
    processing: [
      "Divide the mission into tasks",
      "Match tasks to robot capabilities and available resources",
      "Revise assignments and task order as conditions change",
    ],
    outputs: [
      "Task assignments for each robot",
      "A coordinated sequence of actions",
      "Revised plans for changing conditions",
    ],
  },
  RAG: {
    title: "Knowledge Intelligence",
    subtitle: "Knowledge assets for intelligent underwater operations and maintenance",
    description:
      "DeepMatrix uses RAG as the code for Knowledge Intelligence. RAG stands for retrieval-augmented generation. The system would manage equipment records and generate maintenance advice citing relevant manuals and repair logs.",
    inputs: [
      "Equipment documentation and component specifications",
      "Manuals, repair records and fault reports",
      "Operating procedures and expert guidance",
    ],
    processing: [
      "Organize information across the equipment lifecycle",
      "Retrieve and link equipment records, fault reports and maintenance history",
      "Generate answers that cite the retrieved sources",
    ],
    outputs: [
      "Answers to technical questions",
      "Troubleshooting and maintenance guidance",
      "Operational knowledge for future missions",
    ],
  },
  "Edge AI": {
    title: "Edge AI",
    subtitle: "Embodied AI on board underwater robots",
    description:
      "Onboard systems would interpret sensor data, plan local movements and execute actions within mission permissions and safety limits, even when communication is limited.",
    inputs: [
      "Camera, sonar and inertial navigation data, plus Doppler velocity measurements",
      "Mission objectives",
      "Robot status",
    ],
    processing: [
      "Interpret the surroundings and identify targets",
      "Plan local paths, avoid obstacles and control movement",
      "Respond to interrupted communications within safety limits",
    ],
    outputs: [
      "Local robot actions",
      "Updates on environmental conditions and mission status",
      "Exception reports or safety status",
    ],
  },
};

const modulesByLocale: Record<Locale, SoftwareModule[]> = {
  zh: softwareModules,
  en: softwareModules.map((module) => ({ ...module, ...englishCopy[module.code] })),
};

export function getSoftwareModules(locale: Locale): SoftwareModule[] {
  return modulesByLocale[locale];
}

export function getSoftwareLabel({ code, title }: SoftwareModule): string {
  return code === title ? title : `${code} · ${title}`;
}

export function getSoftwareModule(
  slug: string,
  locale: Locale = "zh",
): SoftwareModule | undefined {
  return getSoftwareModules(locale).find((module) => module.slug === slug);
}

export function getRelatedModules(
  module: SoftwareModule,
  locale: Locale = "zh",
): SoftwareModule[] {
  const modules = getSoftwareModules(locale);
  return module.relatedModules
    .map((code) => modules.find((candidate) => candidate.code === code))
    .filter((candidate): candidate is SoftwareModule => candidate !== undefined);
}
