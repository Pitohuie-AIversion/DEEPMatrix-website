import { describe, expect, it } from "vitest";
import { isLocale, localizedPath, locales, unprefixedPath } from "../../src/data/i18n";
import { isNavigationActive, navigationItems } from "../../src/data/navigation";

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

describe("localized paths", () => {
  it.each(locales)("round trips %s links and keeps one active navigation item", (locale) => {
    expect(localizedPath(locale, "/")).toBe(`/${locale}`);
    for (const { href, label } of navigationItems) {
      const localized = localizedPath(locale, href);
      expect(unprefixedPath(localized)).toBe(href);
      expect(label[locale].trim()).not.toBe("");
      const active = navigationItems.filter((item) =>
        isNavigationActive(unprefixedPath(localized), item.href),
      );
      expect(active.map((item) => item.href)).toEqual([href]);
    }
    const detail = unprefixedPath(`/${locale}/software/world-model`);
    expect(isNavigationActive(detail, "/software")).toBe(true);
    expect(isNavigationActive(detail, "/")).toBe(false);
  });

  it("recognizes only complete, supported language segments", () => {
    for (const prefix of ["english", "zh-CN", "es", "constructor", ""]) {
      expect(isLocale(prefix)).toBe(false);
      expect(unprefixedPath(`/${prefix}/about`)).toBe(`/${prefix}/about`);
    }
  });
});
