import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3118";

export default defineConfig({
  testDir: "./tests/e2e",
  use: {
    baseURL,
    channel: process.env.PLAYWRIGHT_CHANNEL,
    trace: "retain-on-failure",
  },
  webServer: {
    command: "pnpm start --hostname 127.0.0.1 --port 3118",
    url: `${baseURL}/en`,
  },
});
