import { describe, expect, it } from "vitest";
import {
  getRelatedModules,
  getSoftwareModule,
  getSoftwareModules,
  getSourceLabel,
  softwareModules,
} from "../../src/data/software";

describe("software capability data", () => {
  it("defines exactly the five script-led top-level capabilities", () => {
    expect(softwareModules.map(({ code }) => code)).toEqual([
      "SEAgent",
      "WM",
      "TA",
      "RAG",
      "Edge AI",
    ]);
  });

  it("distinguishes the Knowledge Intelligence name from the RAG technique", () => {
    expect(getSoftwareModule("knowledge-intelligence", "en")).toMatchObject({
      code: "RAG",
      title: "Knowledge Intelligence",
      description: expect.stringMatching(/retrieval-augmented generation/i),
    });
    expect(getSoftwareModule("knowledge-intelligence", "zh")).toMatchObject({
      code: "RAG",
      title: "知识智能",
      description: expect.stringContaining("检索增强生成"),
    });
  });

  it("uses unique fixed slugs and marks unverified work honestly", () => {
    const slugs = softwareModules.map(({ slug }) => slug);

    expect(new Set(slugs).size).toBe(5);
    expect(slugs).toEqual([
      "seagent",
      "world-model",
      "task-allocation",
      "knowledge-intelligence",
      "edge-ai",
    ]);
    expect(
      softwareModules.every(
        ({ implementationStatus, demonstrationType }) =>
          implementationStatus === "unverified" &&
          demonstrationType === "planned",
      ),
    ).toBe(true);
  });

  it("resolves module details and related capabilities by the fixed identifiers", () => {
    const seagent = getSoftwareModule("seagent");

    expect(seagent?.code).toBe("SEAgent");
    expect(seagent && getRelatedModules(seagent).map(({ code }) => code)).toEqual(
      ["WM", "TA", "RAG", "Edge AI"],
    );
    expect(getSoftwareModule("not-a-module")).toBeUndefined();
  });

  it("keeps the same identifiers, source, status and related modules in both locales", () => {
    const english = getSoftwareModules("en");
    const chinese = getSoftwareModules("zh");
    expect(english.map(({ slug }) => slug)).toEqual(chinese.map(({ slug }) => slug));

    for (const capability of english) {
      const translated = getSoftwareModule(capability.slug, "zh");
      expect(translated).toMatchObject({
        id: capability.id,
        code: capability.code,
        contentSource: capability.contentSource,
        evidence: capability.evidence,
        implementationStatus: capability.implementationStatus,
        demonstrationType: capability.demonstrationType,
        relatedModules: capability.relatedModules,
      });

      for (const locale of ["en", "zh"] as const) {
        const related = getRelatedModules(capability, locale);
        expect(related.map(({ code }) => code)).toEqual(capability.relatedModules);
        for (const item of related) {
          expect(item).toEqual(getSoftwareModule(item.slug, locale));
        }
      }
    }
  });

  it("localizes descriptions, workflow steps and source labels in every detail", () => {
    for (const locale of ["en", "zh"] as const) {
      for (const capability of getSoftwareModules(locale)) {
        const copy = [
          capability.subtitle,
          capability.description,
          ...capability.inputs,
          ...capability.processing,
          ...capability.outputs,
          getSourceLabel(capability.contentSource, locale),
        ];
        for (const line of copy) {
          expect(line.trim()).not.toBe("");
          expect(/\p{Script=Han}/u.test(line)).toBe(locale === "zh");
        }
      }
    }
  });
});
