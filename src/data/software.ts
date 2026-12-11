import type { SoftwareModule } from "@/types/software";

const scriptSource = "DeepMatrix网站脚本1.0.docx";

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
    title: "World Model",
    subtitle: "水下世界模型",
    description:
      "规划中融合多模态环境观测、机器人状态、物理条件和候选动作，用于表达动态环境、推演可能状态并辅助风险评估。",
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
    title: "Task Allocation",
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
    title: "Knowledge Intelligence",
    subtitle: "水下知识资产与智能运维",
    description:
      "规划中整合设备资料、操作手册、维修记录、故障案例、作业规范和专家经验，提供可追溯检索及面向运维的知识支持。",
    inputs: ["产品资料与零部件参数", "操作手册、维修记录与故障案例", "作业规范和专家经验"],
    processing: ["组织生命周期知识资产", "检索并关联设备、故障与维护信息", "生成可追溯的信息参考"],
    outputs: ["专业信息查询", "故障辅助诊断与维护建议", "可积累的作业知识"],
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
    title: "Edge AI",
    subtitle: "端侧具身智能",
    description:
      "规划中由机器人本体的智能计算与控制系统处理现场感知、局部规划和动作执行，并在既定任务授权与安全边界内应对弱通信。",
    inputs: ["视觉、声呐、惯性导航和测速信息", "上层任务目标", "机器人本体状态"],
    processing: ["环境感知与目标识别", "局部路径规划、避障与运动控制", "按安全边界处理通信中断"],
    outputs: ["机器人局部动作", "环境与任务状态反馈", "异常处置或安全保护状态"],
    implementationStatus: "unverified",
    demonstrationType: "planned",
    relatedModules: ["SEAgent", "WM", "TA", "RAG"],
    evidence: [],
    contentSource: scriptSource,
  },
];

export function getSoftwareModule(slug: string): SoftwareModule | undefined {
  return softwareModules.find((module) => module.slug === slug);
}

export function getRelatedModules(module: SoftwareModule): SoftwareModule[] {
  return module.relatedModules
    .map((code) => softwareModules.find((candidate) => candidate.code === code))
    .filter((candidate): candidate is SoftwareModule => candidate !== undefined);
}
