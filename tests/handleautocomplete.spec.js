import { test, expect } from "@playwright/test";

test("Handle autocomplete", async ({ page }) => {
  await page.goto("https://www.google.com");
  await page.locator("textarea[name='q']").fill("yuvan shankar raja");
  await page.waitForSelector("li[role='presentation']");

  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
});

test.only("Handle autocomplete with multiple options", async ({ page }) => {
  await page.goto("https://www.google.com");
  await page.locator("textarea[name='q']").fill("yuvan shankar raja");
  await page.waitForSelector("li[role='presentation']");
  const element=await page.$$("li[role='presentation']");

  for (let i = 0; i < element.length; i++) {
    const option = element[i];
    const text = await option.textContent();
    console.log(`Option ${i + 1}: ${text}`);
    if (text.includes("telugu")) {
      await option.click();
      break;
    }
  }
});
