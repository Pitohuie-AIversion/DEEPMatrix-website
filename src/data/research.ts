export const researchCopy = {
  en: {
    categories: [
      { title: "Software", description: "Verified software releases and engineering demonstrations." },
      { title: "Simulations", description: "Simulation materials with source and scenario context." },
      { title: "Experiments", description: "Experimental records and their supporting documentation." },
      { title: "Patents", description: "Patent records with verified identifiers and links." },
      { title: "Research papers", description: "Research papers with full bibliographic details." },
    ],
    empty: "No research or engineering results are listed yet. We will add entries after verifying the sources and publication details.",
  },
  zh: {
    categories: [
      { title: "软件", description: "经核验的软件发布记录与工程演示。" },
      { title: "仿真", description: "注明来源及场景背景的仿真材料。" },
      { title: "实验", description: "实验记录及相关证明材料。" },
      { title: "专利", description: "已核验专利编号与链接的专利记录。" },
      { title: "论文", description: "附有完整书目信息的研究论文。" },
    ],
    empty: "目前暂无研发成果条目。我们会在核验原始资料和发布信息后添加条目。",
  },
} as const;
