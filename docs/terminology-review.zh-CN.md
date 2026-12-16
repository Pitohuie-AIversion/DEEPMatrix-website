# DeepMatrix 中英文术语复核

2026-12-15 · 基于 `f41911f` 及当前工作区的双语页面

**修订结果**　中英文页面已区分 RAG 技术含义与项目能力名，统一五阶段名称、技术架构、仿真和研发成果用语。能力卡、关于页和相关能力链接共用名称格式。原图、五个代号和固定路径不变。各项能力的实现状态仍为“未经核验”，演示仍为“规划中”。

下文保留审查时发现的差异与选词依据。“现有”和“当前”指修订前的页面。正式译文以 [软件能力数据](../src/data/software.ts)、[应用流程](../src/data/applications.ts)和[双语页面文案](../src/data/i18n.ts)为准。

项目命名以[原始脚本](../doc/DeepMatrix网站脚本1.0.docx)的五个小节及“整体架构展示页面”、[项目规则](../doc/rules.md)第 2.2 节和[开发路线图](../doc/DeepMatrix_V3_Overall_Development_Roadmap.md)第 43–47 行为准。外部资料用于核对术语和公开称谓，不能证明本站描述的功能已经实现。

## 1. 优先处理的三处歧义

### RAG 是技术缩写，Knowledge Intelligence 是能力名

[README 的能力列表](../README.md#L8)原先把 `Knowledge Intelligence (RAG)` 与 `World Model (WM)`、`Task Allocation (TA)` 并列，容易让人按相同规则展开缩写。中英文详情页也没有解释二者的关系。[原始论文](https://proceedings.neurips.cc/paper_files/paper/2020/file/6b493230205f780e1bc26945df7481e5-Paper.pdf#page=1)和 [AWS 中文说明](https://aws.amazon.com/cn/what-is/knowledge-base/)均将 RAG 解释为 Retrieval-Augmented Generation，即检索增强生成。检索资料、归档记录和依据检索结果生成回答是不同操作。

建议 README 的能力列表只写五个英文名，另列代号。在[知识智能详情文案](../src/data/software.ts#L67)首次提到 RAG 时加入以下说明，保留 `knowledge-intelligence` 路径。

> DeepMatrix 用 RAG 标识“知识智能”这项能力。RAG 指检索增强生成，即先检索相关资料，再依据检索结果生成回答。该能力的规划范围还包括设备知识管理与运维支持。

> DeepMatrix uses RAG as the code for Knowledge Intelligence. RAG stands for retrieval-augmented generation, a method that uses retrieved information to generate answers. The planned capability also covers equipment knowledge management and maintenance support.

### 巡检阶段要区分操作、目标和结果

[首页与应用页](../src/data/applications.ts#L24)共用一套数据，但第 01、04、05 阶段的中文与[路线图第 312–316 行](../doc/DeepMatrix_V3_Overall_Development_Roadmap.md#L312)不同。英文的 Environment 和 Knowledge 也没有说明这一阶段要做什么。建议按下表统一，英文为本次编辑建议。

| 阶段 | 现有中英文 | 建议中英文 | 当前显示的能力 | 路线图规划的参与能力 |
| --- | --- | --- | --- | --- |
| 01 | 任务意图 / Task intent | 任务输入 / Mission input | SEAgent | SEAgent |
| 02 | 环境认知 / Environment | 环境认知 / Environmental understanding | WM | WM |
| 03 | 任务分配 / Allocation | 任务分配 / Task allocation | TA | TA |
| 04 | 端侧执行 / Execution | 任务执行 / Task execution | Edge AI | TA、Edge AI、WM |
| 05 | 知识积累 / Knowledge | 结果归档 / Results archiving | RAG | Edge AI、RAG |

第 01 阶段由用户输入巡检需求，SEAgent 再理解意图。第 04 阶段可在说明中保留“端侧执行”。第 05 阶段归档的是巡检记录，积累知识是后续用途。当前静态页面的 `capability` 只容纳一个代号，可标为“代表能力 / Featured capability”。完整参与关系留给规划中的演示，避免把单一代号读成全部参与方。

### 英文能力定位遗漏了中文里的技术信息

[软件数据](../src/data/software.ts#L105)同时用于首页、软件矩阵、详情页及关于页。下表区分项目名称和能力定位。英文定位是建议译文，中文定位沿用脚本。

| 代号 | 项目英文名 / 中文短名 | 中文定位 | 建议英文定位 |
| --- | --- | --- | --- |
| SEAgent | SEAgent / SEAgent | 水下多智能体决策中枢 | Decision hub for underwater multi-agent systems |
| WM | World Model / 世界模型 | 水下世界模型 | World model for underwater environments |
| TA | Task Allocation / 任务分配 | 多智能体任务分配与协同决策 | Multi-agent task allocation and collaborative decision-making |
| RAG | Knowledge Intelligence / 知识智能 | 水下知识资产与智能运维 | Knowledge assets for intelligent underwater operations and maintenance |
| Edge AI | Edge AI / 端侧智能 | 端侧具身智能 | Embodied AI on board underwater robots |

- **SEAgent** 保留原英文定位。[首页原图](../public/images/seabed-layout.webp)中的“任务决策大模型”与[广州市科技局转载的 SEAgent 1.0 发布报道](https://kjj.gz.gov.cn/xwlb/yw/content/post_10814113.html)语境一致。[深海智人参展手册](https://marketingmanual.adipec.com/Exhibitors/ADIPEC26-CN-159/Brochures/20260928-060615-ADIPEC26-CN-159-brochure.pdf#page=15)也用智能中枢描述其角色。介绍具体版本时可用模型名称，介绍架构角色时用“决策中枢”。保留原图，勿据报道改变核验状态。
- **WM** 现有副题 `A model of the underwater environment` 容易让人只想到环境地图。保留正文中的动作和预测语义，例如“推演不同动作下的环境变化和机器人状态”。参见 [Ha 与 Schmidhuber 的 World Models](https://worldmodels.github.io/)。
- **TA** 现有副题 `Task assignment and coordination across robots` 没有明确“协同决策”。[多机器人任务分配研究](https://robotics.usc.edu/publications/media/uploads/pubs/347.pdf#page=1)使用 MRTA 指多机器人任务分配。本站沿用 TA 作项目代号，描述具体分工时可自然使用 `assign tasks to robots`。
- **Edge AI** 现有副题 `Onboard intelligence` 只明确了部署位置。[NVIDIA 的 Edge AI 说明](https://blogs.nvidia.com/blog/what-is-edge-ai/)关注计算发生的位置，[中科院关于具身智能的介绍](https://academics.casad.cas.cn/xshd/kxyjsqylt/2024/d174c/202507/t20250730_5078306.html)强调感知、决策、行动与环境交互。“端侧具身智能”是本项目的具体定位，通用术语 Edge AI 本身不限定具身应用。

## 2. 页面用词与显示

| 位置 | 浏览器或源码中的现象 | 建议 |
| --- | --- | --- |
| [首页按钮](../src/data/home.ts#L8)和[架构页](../src/data/i18n.ts#L58) | “查看技术架构 / View technology architecture”跳到“系统架构 / System architecture” | 沿用首页与路线图的“技术架构”，英文统一为 Technical architecture，按钮用 View technical architecture。导航可保留短名 Architecture / 架构。 |
| [能力详情及关于页的小标题](../src/app/globals.css#L130)、[页脚](../src/components/layout/site-footer.tsx#L10) | CSS 把 SEAgent、Edge AI 和 DeepMatrix 显示成 SEAGENT、EDGE AI 和 DEEPMATRIX。页脚直接写了 DEEPMATRIX。 | 专名保留原始大小写。英文关于页主标题复用品牌口号“Intelligence Beneath the Surface.”，与首页、页脚一致。 |
| [英文架构图](../src/app/%5Blang%5D/architecture/page.tsx#L29) | 代号和标题均为 Edge AI，同一节点显示两次。 | 代号与标题相同时只显示一次。中文保留 Edge AI 和端侧智能。 |
| [首页能力卡](../src/features/software-matrix/software-card.tsx#L55)和[巡检流程](../src/app/%5Blang%5D/page.tsx#L101) | 卡片右上角是序号，流程却直接使用 WM、TA、RAG。首次浏览时缺少对应关系。 | 卡片同时提供代号与名称，例如 WM · 世界模型。RAG 另附技术释义，代号与名称相同的只出现一次。 |
| [SEAgent 输出](../src/data/software.ts#L121) | “统一任务决策”译成了 A coordinated mission plan，决策和计划容易混淆。 | 建议用 A unified mission decision。整体巡检称 mission，分派给机器人的具体工作称 task 或 subtask。 |
| [Edge AI 输入](../src/data/software.ts#L89) | 脚本明确“多普勒测速”，网页泛化为“测速信息 / velocity data”。 | 按脚本写“多普勒测速数据 / Doppler velocity measurements”。[WHOI 的导航说明](https://www.whoi.edu/home/interactive/sentry/sentry.html)可供核对用语，无需推断本项目已装配特定仪器。 |
| [应用说明](../src/data/i18n.ts#L66)及[演示标签](../src/data/software-copy.ts#L20) | 同一页用“模拟执行”和“仿真结果”。枚举 real 的英文 Live 也可能指直播，目前未展示。 | 统一用“仿真 / simulation”。实机演示建议用 Real-robot demonstration。保留当前“实现未经核验 / Unverified”和“演示规划中 / Planned”两项独立状态。 |
| [研发成果](../src/data/research.ts#L18) | 分类用“出版物”，空态用“研究成果”，页面标题用“研发成果”。 | 空态改为“目前暂无研发成果条目”。若分类仅收录路线图中的论文，用“论文 / Research papers”。若范围更广，保留“出版物 / Publications”。 |

**巡检对象无需扩大。** [项目规则第 219 行](../doc/rules.md#L219)明确写出 Autonomous Subsea Cable Inspection，当前概念案例可写“海底电缆自主巡检”。[WHOI 的研究](https://www2.whoi.edu/staff/jkaeli/wp-content/uploads/sites/141/2019/11/Littlefield2019-CableSurvey.pdf#page=1)用 cable inspection 表示电缆巡检。[国家能源局所载文件](https://www.nea.gov.cn/2011-08/19/c_131060562.htm)也将海底电缆、管道分列。建议将“海底管缆巡检”留给同时涉及管道和线缆的规划场景。

## 3. 修订前的审查范围

读取工作区源码和本地已有生产构建，使用 Chrome 检查每种语言的 6 个主页面和 5 个软件详情页。两种语言的代号、路径与状态一致。浏览器实际显示的大小写和重复节点已单独核对。

| 检查 | 结果 |
| --- | --- |
| `pnpm.cmd test` | 退出码 0，11 项通过 |
| `pnpm.cmd exec playwright test tests/e2e/locales.spec.ts --grep "renders localized content and links" --output "$results" --reporter=list` | 退出码 0，22 项通过。使用 Chrome，输出至临时目录 |
| `node -` 运行一次性 Playwright 检查，比较 DOM 原文、可见文本、标题和标签 | 退出码 0，22 页均返回 HTTP 200，语言属性正确 |
| `git diff --check` | 退出码 0，已有文件出现换行符转换提示 |

## 4. 修订后验证

新增[中英文 RAG 释义测试](../tests/unit/software.test.ts#L21)和[浏览器可见文本断言](../tests/e2e/locales.spec.ts#L25)，覆盖能力卡和关于页的名称、五阶段标题、品牌大小写、技术架构标题及 Edge AI 重复显示问题。

| 检查 | 结果 |
| --- | --- |
| `pnpm.cmd typecheck`、`pnpm.cmd lint`、`pnpm.cmd build` | 分别退出 0，生产构建完成 |
| `pnpm.cmd test` | 退出码 0，12 项通过 |
| `pnpm.cmd test:e2e --output "$results" --reporter=list` | 退出码 0，30 项通过。使用 Chrome，输出至临时目录 |
| `node -` 运行一次性 Playwright 排版检查 | 退出码 0。22 个页面各检查 15 种宽度，范围为 320–1440 像素。所查标题和卡片没有文字溢出，巡检阶段标题没有重叠，同排能力标签对齐 |
| `git diff --check` | 退出码 0，已有文件出现换行符转换提示 |
