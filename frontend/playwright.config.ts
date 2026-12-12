import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  workers: 1,
  timeout: 60_000,
  use: { baseURL: "http://127.0.0.1:3031", trace: "retain-on-failure" },
  webServer: [
    { command: `cd ../backend && uv run --locked ${process.env.MARKET_REPLAY_TEST_OPTIMIZATION ? "--extra optimization " : ""}uvicorn lab.api:app --host 127.0.0.1 --port 8031`,
      env: { MARKET_REPLAY_DEMO: "1" }, url: "http://127.0.0.1:8031/health", timeout: 60_000 },
    { command: "npm run start -- --hostname 127.0.0.1 --port 3031",
      url: "http://127.0.0.1:3031", timeout: 60_000, env: { MARKET_LOCAL_PREVIEW: "1", MARKET_REPLAY_API_URL: "http://127.0.0.1:8031" } },
  ],
});
