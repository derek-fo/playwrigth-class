import { test, expect } from "@playwright/test";

test("acessando página do Playwright", async ({ page }) => {
  await page.goto("https://playwright.dev/");
});
