import { describe, expect, it } from "vitest";
import { isNavigationActive } from "../../src/data/navigation";

describe("navigation pathname matching", () => {
  it("matches only the overview root for the home item", () => {
    expect(isNavigationActive("/", "/")).toBe(true);
    expect(isNavigationActive("/software", "/")).toBe(false);
  });

  it("assigns software details to the software navigation item", () => {
    expect(isNavigationActive("/software", "/software")).toBe(true);
    expect(isNavigationActive("/software/seagent", "/software")).toBe(true);
    expect(isNavigationActive("/software-x", "/software")).toBe(false);
  });

  it("requires an exact top-level page or a descendant path", () => {
    expect(isNavigationActive("/architecture", "/architecture")).toBe(true);
    expect(isNavigationActive("/architecture/detail", "/architecture")).toBe(true);
    expect(isNavigationActive("/architecture-old", "/architecture")).toBe(false);
  });
});
