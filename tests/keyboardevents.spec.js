import { test, expect } from "@playwright/test";

test("keyboard events test", async ({ page }) => {
  await page.goto("https://www.google.com");
  await page.locator("textarea[name='q']").click();
  await page.keyboard.type("actress Chandini Tamilarasan");
  await page.waitForTimeout(2000);
  await page.keyboard.press("Enter");
});

test("multiple keys events", async ({ page }) => {
  await page.goto("https://www.google.com");
  await page.locator("textarea[name='q']").click();
  await page.keyboard.type("actress Chandini Tamilarasan");
  await page.waitForTimeout(2000);

  // Pressing Shift + Enter
  await page.keyboard.down("Shift");
  await page.keyboard.press("Enter");
  await page.keyboard.up("Shift");
  await page.keyboard.press("Meta+A"); // Select all text
  await page.keyboard.press("Meta+C"); // Copy selected text
  await page.keyboard.press("Backspace"); // Copy selected text
  await page.keyboard.type("Meta+V"); // Paste copied text

  // Wait for a while to see the effect
  await page.waitForTimeout(2000);
});

test.only("keyboard shift events", async ({ page }) => {
  await page.goto("https://www.google.com");
  await page.locator("textarea[name='q']").focus();
  await page.keyboard.type("actress Chandini Tamilarasan");
  await page.waitForTimeout(2000);
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.down("Shift");

  for(let i = 0; i < 'Tamilarasan'.length; i++) {
    await page.keyboard.press("ArrowLeft");

  }

  await page.keyboard.up("Shift");
  await page.waitForTimeout(2000);
  await page.keyboard.press("Backspace");
  await page.waitForTimeout(2000);
  await page.keyboard.press("Enter");
});
