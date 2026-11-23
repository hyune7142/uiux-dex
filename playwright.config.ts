import { defineConfig, devices } from "@playwright/test";

// 운영 빌드로 시험한다: npm run build 후 npm run test:e2e
export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  use: { baseURL: "http://localhost:3790", trace: "retain-on-failure" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: { command: "npx next start -p 3790", url: "http://localhost:3790", reuseExistingServer: false },
});
