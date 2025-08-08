import { test, expect } from "@playwright/test";
test.use({
  viewport: { width: 2560, height: 1102 },
  ignoreHTTPSErrors: true,
});
test("Verifying the error message", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("wrong_password");
  await page.getByRole("button", { name: "Login" }).click();
  const errormessage = await page
    .locator("//h3[contains(text(),'Epic sadface')]")
    .textContent();
  console.log("Error message: ", errormessage);
  expect(errormessage.includes("service")).toBeTruthy();
  expect(errormessage=="Epic sadface: Username and password do not match any user in this service").toBeTruthy();
});
