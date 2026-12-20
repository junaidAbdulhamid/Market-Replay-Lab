import { resolve } from "node:path";
import { defineConfig } from "@playwright/test";

/**
 * Browser tests run against a dedicated database and data directory, sign in through the real UI and
 * seed labelled synthetic datasets with `python -m lab.seed`. No demo mode is involved. The Anthropic key
 * is forced empty so AI Research shows its "not configured" state and no test can make a billed call.
 */
export const e2e = {
  database: process.env.E2E_DATABASE_URL ?? process.env.DATABASE_URL ?? "postgresql://replay:replay@127.0.0.1:54329/replay_test",
  data: resolve(__dirname, "../backend/var/e2e/data"),
  apiPort: Number(process.env.E2E_API_PORT ?? 8031),
  webPort: Number(process.env.E2E_WEB_PORT ?? 3031),
};

export default defineConfig({
  testDir: "./tests",
  workers: 1,
  timeout: 90_000,
  use: { baseURL: `http://127.0.0.1:${e2e.webPort}`, trace: "retain-on-failure",
    // Set E2E_BROWSER_CHANNEL=chrome to use an installed Google Chrome instead of the bundled browser.
    ...(process.env.E2E_BROWSER_CHANNEL ? { channel: process.env.E2E_BROWSER_CHANNEL } : {}) },
  webServer: [
    { command: `cd ../backend && uv run --locked ${process.env.MARKET_REPLAY_TEST_OPTIMIZATION ? "--extra optimization " : ""}uvicorn lab.api:app --host 127.0.0.1 --port ${e2e.apiPort}`,
      env: { DATABASE_URL: e2e.database, MARKET_REPLAY_DATA: e2e.data, ANTHROPIC_API_KEY: "", ANTHROPIC_AUTH_TOKEN: "", MARKET_SIGNUP: "open" },
      url: `http://127.0.0.1:${e2e.apiPort}/health`, timeout: 60_000 },
    { command: `npm run start -- --hostname 127.0.0.1 --port ${e2e.webPort}`,
      url: `http://127.0.0.1:${e2e.webPort}/login`, timeout: 60_000,
      env: { MARKET_REPLAY_API_URL: `http://127.0.0.1:${e2e.apiPort}` } },
  ],
});
