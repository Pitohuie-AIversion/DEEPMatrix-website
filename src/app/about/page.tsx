import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/sections/page-intro";
import { softwareModules } from "@/data/software";

export const metadata: Metadata = {
  title: "About",
  description:
    "About the DeepMatrix underwater robotics intelligence ecosystem and its technical direction.",
};

export default function AboutPage() {
  return (
    <>
      <PageIntro
        description="DeepMatrix presents a connected software ecosystem for intelligent underwater robotic systems."
        eyebrow="About DeepMatrix"
        title="Intelligence beneath the surface."
      />
      <section className="page-section">
        <div className="site-shell about-grid">
          <div className="about-copy">
            <p>
              DeepMatrix 的愿景是连接任务理解、环境认知、协同决策、机器人
              执行与作业知识，让访客能够探索水下机器人智能软件生态的构成。
            </p>
            <p>
              本网站以五项能力组织内容：SEAgent、World Model、Task Allocation、
              Knowledge Intelligence 与 Edge AI。它们目前代表规划中的展示
              方向；实际系统实现状态需要单独核验。
            </p>
            <p>
              网站内容会区分已实现、部分实现、规划中与未经核验的能力，也会将
              概念演示与真实实验结果清楚区分。
            </p>
          </div>
          <aside className="detail-panel">
            <h2>Explore the capability map</h2>
            <ul>
              {softwareModules.map((module) => (
                <li key={module.slug}>
                  <Link
                    className="text-link"
                    href={`/software/${module.slug}`}
                  >
                    {module.code} · {module.subtitle}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
