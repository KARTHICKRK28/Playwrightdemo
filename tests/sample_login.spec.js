import { test, expect } from "@playwright/test";

test("Sample Login Test", async ({ page }) => {
  await page.goto("https://wikipedia.org");
  await expect(page).toHaveTitle(/Wikipedia/);
  await page.locator("//input[@id='searchInput']").fill("Namitha");
  await page.locator("//i[@class='sprite svg-search-icon']").click();
});

test.only("Verifying the expect test", async ({ page }) => {
  expect("Karthick").toContain("Karthick");
  expect("Karthick").toBe("Karthick");
});

test("Verifying the number comparison", async ({ page }) => {
  expect(10).toBeGreaterThan(5);
  expect(10).toBeLessThan(15);
  expect(10).toEqual(10);
  expect(10).not.toEqual(20);
  expect(true).toBeTruthy();
});

test("Verifying the negative number comparison", async ({ page }) => {
  expect(-10).toBeLessThan(0);
  expect(-10).toBeLessThanOrEqual(-10);
  expect(false).toBeFalsy();
});

test.only("Verifying swagger titile", async ({ page }) => {
  await page.goto(
    "https://dstvstore-headless-qa.azurewebsites.net/api/index.html"
  );
  await expect(page).toHaveTitle(/Swagger UI/);
  const url = page.url();
  console.log("Current URL: ", url);
  const title=page.title();
  console.log("Page Title: ", title);
 
});
