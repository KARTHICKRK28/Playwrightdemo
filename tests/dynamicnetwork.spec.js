import{test,expect} from "@playwright/test";

test("Work with Dynamic load Test", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://freelance-learn-automation.vercel.app/login");

  await page.getByText("New user? Signup").click();

  await page.waitForLoadState("networkidle");

  const count = await page.locator('//input[@type="checkbox"]').count();

  expect(count).toBe(8);    



  
});