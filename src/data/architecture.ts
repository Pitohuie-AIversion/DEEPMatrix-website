export const architectureCopy = {
  en: {
    notice: "Conceptual architecture diagram.",
    explanation: "The arrows show how SEAgent would exchange information with each capability. System integration remains unverified.",
    mapLabel: "Planned relationships between SEAgent and the four specialist capabilities",
    roles: {
      SEAgent: "Multi-agent decision hub",
      WM: "Environmental understanding and prediction",
      TA: "Multi-robot coordination",
      RAG: "Knowledge management and maintenance support",
      "Edge AI": "Onboard perception and action",
    },
    evidence: "No verified evidence of system integration is available here.",
  },
  zh: {
    notice: "技术架构概念图。",
    explanation: "箭头表示规划中 SEAgent 与四项专业能力之间的双向信息流。系统集成情况未经核验。",
    mapLabel: "规划中 SEAgent 与四项专业能力之间的关系",
    roles: {
      SEAgent: "多智能体决策中枢",
      WM: "环境认知与预测",
      TA: "多机器人协同",
      RAG: "知识管理与运维支持",
      "Edge AI": "端侧感知与执行",
    },
    evidence: "目前尚无经核验的系统集成证据。",
  },
} as const;
