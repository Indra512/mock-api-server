// playwright.config.ts
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/',

  // Run tests in parallel (doesn't matter much for API-only)
  fullyParallel: true,

  // Fail build on accidental `test.only` in CI
  forbidOnly: !!process.env.CI,

  // Retries for flaky tests (CI only)
  retries: process.env.CI ? 2 : 0,

  // Run in a single worker for simplicity (can be >1 if you want parallel API runs)
  workers: process.env.CI ? 1 : undefined,

  // Use HTML report
  reporter: 'html',
});
