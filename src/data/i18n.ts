export const locales = ["en", "zh"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}

export function localizedPath(locale: Locale, path: string) {
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

export function unprefixedPath(pathname: string) {
  const prefix = pathname.split("/")[1];
  return isLocale(prefix) ? pathname.slice(prefix.length + 1) || "/" : pathname;
}

export const localeLabels: Record<Locale, string> = {
  en: "English",
  zh: "中文",
};

export const pageCopy = {
  en: {
    skip: "Skip to content",
    home: "DeepMatrix home",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    mainNav: "Main navigation",
    language: "Language",
    tagline: "Intelligence Beneath the Surface.",
    disclosure: "We label planned demonstrations and identify capabilities whose implementation remains unverified.",
    about: "About DeepMatrix",
    notFound: "Page not found",
    missingHeading: "We couldn’t find that page.",
    missingHelp: "Check the address or return to the DeepMatrix overview.",
    back: "Back to overview",
  },
  zh: {
    skip: "跳到主要内容",
    home: "DeepMatrix 首页",
    openMenu: "打开导航菜单",
    closeMenu: "关闭导航菜单",
    mainNav: "主导航",
    language: "语言",
    tagline: "智能，源于水下。",
    disclosure: "规划中的演示和实现情况未经核验的能力均有明确标注。",
    about: "关于 DeepMatrix",
    notFound: "未找到页面",
    missingHeading: "找不到你要访问的页面。",
    missingHelp: "请检查网址，或返回 DeepMatrix 首页。",
    back: "返回首页",
  },
} as const;

export const contentCopy = {
  en: {
    software: ["Software matrix", "Five capabilities. One connected system.", "The five capabilities below describe the planned software ecosystem. Their implementation has yet to be independently verified."],
    architecture: ["Technical architecture", "One interface. Specialist capabilities.", "In the proposed architecture, SEAgent provides a single interface for users to access four specialist capabilities."],
    applications: ["Applications", "Autonomous subsea cable inspection.", "This static overview shows the five stages of a planned inspection, from mission input to results archiving. It includes no live robot control or simulation."],
    research: ["Research & results", "Evidence before claims.", "Research and engineering results will be published with verifiable sources, dates, status, and related capabilities."],
    about: [pageCopy.en.about, pageCopy.en.tagline, "DeepMatrix presents an integrated software ecosystem for intelligent underwater robotic systems."],
  },
  zh: {
    software: ["软件矩阵", "五项能力，一体化系统。", "以下五项核心能力构成了规划中的软件生态。各项能力的实现情况尚未经过独立核验。"],
    architecture: ["技术架构", "统一接口，专业能力协同。", "在规划的技术架构中，用户可通过 SEAgent 这一统一接口使用四项专业能力。"],
    applications: ["应用场景", "海底电缆自主巡检。", "本页以静态流程展示规划中的五个巡检阶段，从任务输入到结果归档，不涉及实时控制或仿真。"],
    research: ["研发成果", "先核验证据，再发布成果。", "发布研究与工程成果前，我们会核实资料来源、日期、成果状态及对应的软件能力。"],
    about: [pageCopy.zh.about, pageCopy.zh.tagline, "DeepMatrix 展示面向智能水下机器人系统的综合软件生态。"],
  },
} as const;
