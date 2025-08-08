import { test, expect } from "@playwright/test";

test("Valid login", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/hovers");
  await page.waitForTimeout(2000);
  await page.locator("//div[@class='row']//div[2]//img[1]").first().hover();
  await page.waitForTimeout(2000);
  await page.locator("//a[normalize-space()='View profile']").nth(1).click();
  const text=await page.locator("//h1[normalize-space()='Not Found']");
  console.log("Text is: " + await text.textContent());
});
