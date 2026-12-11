import { describe, expect, it } from "vitest";
import {
  getRelatedModules,
  getSoftwareModule,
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
});
