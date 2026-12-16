import { expect, test } from "@playwright/test";

const routes = [
  { path: "", en: /Intelligence/i, zh: /智能/ },
  { path: "/software", en: /capabilities/i, zh: /能力/ },
  { path: "/architecture", en: /interface/i, zh: /接口/ },
  { path: "/applications", en: /inspection/i, zh: /巡检/ },
  { path: "/research", en: /evidence/i, zh: /证据/ },
  { path: "/about", en: /beneath/i, zh: /水下/ },
  { path: "/software/seagent", en: /SEAgent/, zh: /SEAgent/ },
  { path: "/software/world-model", en: /World Model/, zh: /世界模型/ },
  { path: "/software/task-allocation", en: /Task Allocation/, zh: /任务分配/ },
  { path: "/software/knowledge-intelligence", en: /Knowledge Intelligence/, zh: /知识/ },
  { path: "/software/edge-ai", en: /Edge AI/, zh: /端侧/ },
];

const stageTitles = {
  en: ["Mission input", "Environmental understanding", "Task allocation", "Task execution", "Results archiving"],
  zh: ["任务输入", "环境认知", "任务分配", "任务执行", "结果归档"],
};
const cardTitles = {
  en: ["SEAgent", "WM · World Model", "TA · Task Allocation", "RAG · Knowledge Intelligence", "Edge AI"],
  zh: ["SEAgent", "WM · 世界模型", "TA · 任务分配", "RAG · 知识智能", "Edge AI · 端侧智能"],
};
// Check what visitors see, including any capitalization applied by CSS.
const rendered = { useInnerText: true };

for (const locale of ["en", "zh"] as const) {
  const root = `/${locale}`;
  const validPaths = routes.map(({ path }) => root + path);
  const other = locale === "en" ? "/zh" : "/en";
  const language = locale === "en" ? "English" : "中文";

  for (const route of routes) {
    const url = root + route.path;
    test(`${url} renders localized content and links`, async ({ page }) => {
      const errors: Error[] = [];
      page.on("pageerror", (error) => errors.push(error));
      const response = await page.goto(url);
      expect(response?.status()).toBe(200);
      await expect(page).toHaveURL(url);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(route[locale]);
      expect((await page.title()).match(/DeepMatrix/g)).toHaveLength(1);
      for (const [selector, expected] of [
        ['link[rel="canonical"]', url],
        ['link[rel="alternate"][hreflang="en"]', `/en${route.path}`],
        ['link[rel="alternate"][hreflang="zh"]', `/zh${route.path}`],
      ]) {
        const href = await page.locator(selector).getAttribute("href");
        expect(href).toBeTruthy();
        expect(new URL(href ?? "", page.url()).pathname).toBe(expected);
      }
      await expect(page.locator('meta[name="description"]')).toHaveAttribute(
        "content",
        locale === "en" ? /^[^\p{Script=Han}]+$/u : /\p{Script=Han}/u,
      );

      const main = await page.getByRole("main").innerText();
      if (locale === "en") {
        expect(main).not.toMatch(/\p{Script=Han}/u);
      } else {
        expect(main).toMatch(/\p{Script=Han}/u);
        // Allow product names and abbreviations, but catch untranslated phrases.
        expect(main).not.toMatch(/\b[A-Za-z]+(?: +[A-Za-z]+){3,}\b/);
      }

      await expect(page.locator("footer strong")).toHaveText("DeepMatrix", rendered);
      if (route.path === "" || route.path === "/software") {
        await expect(page.locator(".capability-card__title")).toHaveText(cardTitles[locale], rendered);
      }
      if (route.path === "" || route.path === "/applications") {
        const selector = route.path === "" ? ".application-step strong" : ".stage-card h2";
        await expect(page.locator(selector)).toHaveText(stageTitles[locale], rendered);
      }
      if (route.path === "/architecture") {
        await expect(page.locator("main .eyebrow")).toHaveText(
          locale === "en" ? "Technical architecture" : "技术架构",
          rendered,
        );
        const edge = page.locator(`.architecture-node[href="${root}/software/edge-ai"]`);
        expect((await edge.innerText()).match(/Edge\s+AI/g)).toHaveLength(1);
      }
      if (route.path === "/about") {
        await expect(page.locator(".about-grid .detail-panel a")).toHaveText(cardTitles[locale], rendered);
        await expect(page.locator("main .eyebrow")).toContainText("DeepMatrix", rendered);
        await expect(page.getByRole("heading", { level: 1 })).toHaveText(
          locale === "en" ? "Intelligence Beneath the Surface." : "智能，源于水下。",
          rendered,
        );
      }
      if (route.path === "/software/seagent" || route.path === "/software/edge-ai") {
        const code = route.path === "/software/seagent" ? "SEAgent" : "Edge AI";
        await expect(page.locator("main .eyebrow")).toContainText(code, rendered);
      }

      const section = route.path.startsWith("/software/") ? "/software" : route.path;
      await expect(page.locator('.site-nav [aria-current="page"]')).toHaveAttribute(
        "href",
        root + section,
      );
      await expect(page.getByRole("contentinfo")).toContainText(
        locale === "en" ? "About DeepMatrix" : "关于 DeepMatrix",
      );
      const switcher = page.locator(".language-switcher");
      await expect(switcher.locator("a[aria-current]")).toHaveText(language);
      await expect(switcher.locator(`a[href="${other + route.path}"]`)).toBeVisible();

      const destinations = await page
        .locator('a[href^="/"]:not(.language-switcher a):not([href^="/images/"])')
        .evaluateAll((links: HTMLAnchorElement[]) => links.map((link) => link.pathname));
      expect(destinations.filter((path) => !validPaths.includes(path))).toEqual([]);

      for (const width of [1280, 901, 641, 360, 320]) {
        await page.setViewportSize({ width, height: 800 });
        const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
        expect(scrollWidth).toBeLessThanOrEqual(width);
      }
      expect(errors).toEqual([]);
    });
  }

  test(`${root} mobile menu navigates in the selected language`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto(root);
    const menu = page.locator(".menu-button");
    await menu.click();
    await expect(page.locator(".site-nav a").first()).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(menu).toBeFocused();
    await menu.click();
    const software = locale === "en" ? "Software" : "软件";
    await page.locator(".site-nav").getByRole("link", { name: software }).click();
    await expect(page).toHaveURL(`${root}/software`);
    await expect(menu).toHaveAttribute("aria-expanded", "false");
    await page.locator(`main a[href="${root}/software/seagent"]`).click();
    await expect(page).toHaveURL(`${root}/software/seagent`);
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
  });

  test(`${root} returns a localized 404 for unknown software`, async ({ page }) => {
    const response = await page.goto(`${root}/software/unknown`);
    expect(response?.status()).toBe(404);
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await expect(page).toHaveTitle(locale === "en" ? /Page not found/ : /未找到页面/);
    const back = locale === "en" ? "Back to overview" : "返回首页";
    await expect(page.getByRole("link", { name: back })).toHaveAttribute("href", root);
    await page.getByRole("link", { name: back }).click();
    await expect(page).toHaveURL(root);
  });
}

test.describe("server-rendered language links", () => {
  test.use({ javaScriptEnabled: false });

  test("invalid pages and language prefixes return usable 404 pages without scripts", async ({ page }) => {
    for (const [path, locale] of [
      ["/zh/no-such-page", "zh"],
      ["/zh/software/missing", "zh"],
      ["/en/zh", "en"],
      ["/fr/about", "en"],
    ]) {
      const response = await page.goto(path);
      expect(response?.status()).toBe(404);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.locator("main a")).toHaveAttribute("href", `/${locale}`);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
    }
  });

  test("Chinese content and the English switch work without scripts", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto("/zh/applications");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/巡检/);
    await page.getByRole("link", { name: "English" }).click();
    await expect(page).toHaveURL("/en/applications");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/inspection/i);
    await page.locator(".site-nav").getByRole("link", { name: "Research" }).click();
    await expect(page).toHaveURL("/en/research");
  });
});

test("switching languages preserves the page, query, and fragment across reloads", async ({ page }) => {
  const path = "/software/world-model?ref=home&tag=a&tag=b#main-content";
  await page.goto(`/en${path}`);
  const switcher = page.locator(".language-switcher");
  await switcher.getByRole("link", { name: "中文" }).click();
  await expect(page).toHaveURL(`/zh${path}`);
  await expect(page.locator("html")).toHaveAttribute("lang", "zh");
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/世界模型/);
  await switcher.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL(`/en${path}`);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/World Model/);
  await page.goBack();
  await expect(page).toHaveURL(`/zh${path}`);
  await expect(page.locator("html")).toHaveAttribute("lang", "zh");
  await page.goForward();
  await expect(page).toHaveURL(`/en${path}`);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("legacy links respect the language choice while explicit prefixes take priority", async ({ page }) => {
  for (const path of ["", "/about", "/software/edge-ai?ref=legacy"]) {
    await page.goto(path || "/");
    await expect(page).toHaveURL(`/en${path}`);
  }
  await page.locator(".language-switcher").getByRole("link", { name: "中文" }).click();
  await expect(page).toHaveURL("/zh/software/edge-ai?ref=legacy");
  await page.goto("/research?ref=legacy");
  await expect(page).toHaveURL("/zh/research?ref=legacy");
  await page.goto("/en/research");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});
