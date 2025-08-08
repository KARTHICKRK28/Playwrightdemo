import { test, expect } from "@playwright/test";

test("File upload test", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
  await page
    .locator("//input[@id='singleFileInput']")
    .setInputFiles("/Users/karthick.r/Downloads/image.jpg");
    //await page.locator("//input[@id='singleFileInput']").setInputFiles("./uploads/image.jpg");
  await page.waitForTimeout(2000);
  await page.getByRole("button", { name: "Upload Single File" }).click();
  const filestatus = await page.locator("//p[@id='singleFileStatus']");
  console.log("File upload status: " + (await filestatus.textContent()));
});

test.only("Multiple file upload test", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
  await page
    .locator("//input[@id='multipleFilesInput']")
    .setInputFiles([
      "./tests/uploads/5867-KARTHICK-R.jpg",
      "./tests/uploads/shared-image.jpg",
    ]);
  await page.waitForTimeout(2000);
  await page.getByRole("button", { name: "Upload Multiple Files" }).click();
  const filestatus = await page.locator("//p[@id='multipleFilesStatus']");
  console.log("Multiple file upload status: " + (await filestatus.textContent()));
});
