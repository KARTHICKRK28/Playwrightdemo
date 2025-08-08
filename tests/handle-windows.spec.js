import { test, expect } from "@playwright/test";
import { promises } from "dns";

test("Handle windows", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://freelance-learn-automation.vercel.app/login");

  const [newPage] = await Promise.all([
    context.waitForEvent("page"),
    page.locator("(//a[contains(@href, 'linkedin.com')])[1]").click(),
  ]);

  await page.waitForTimeout(2000); // Wait for the new page to open
 
  
  await page.locator("text=Sign in with LinkedIn").click();
  console.log("LinkedIn page opened and closed successfully");
});


test.only("Handle window", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://the-internet.herokuapp.com/windows");

  const [newPage] = await Promise.all([
    context.waitForEvent("page"),
    page.locator("//a[normalize-space()='Click Here']").click(),
  ]);

  await page.waitForTimeout(2000); // Wait for the new page to open
  await expect(newPage.locator("h3")).toHaveText("New Window");
  console.log("New window opened successfully with expected text");
  await newPage.close();
  console.log("New window closed successfully");

  await page.close();
  console.log("Original page closed successfully");
  });