import { test, expect } from "@playwright/test";

test("select dropdown option", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
  await page.locator("#colors").selectOption({ label: "Blue" });
  await page.waitForTimeout(1000);
  await page.locator("#colors").selectOption({ value: "red" });
  await page.waitForTimeout(5000);
  await page.locator("#colors").selectOption({ index: 2 });
  await page.waitForTimeout(5000);

  //const value=await page.locator("#colors").textContent();
  //console.log("Dropdown value is: " + value);
  //await expect(value.includes('Red')).toBeTruthy();
});
test("fetching dropdown options", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
  let color = await page.$("#colors");
  let options = await color.$$("option");
  let ddstatus = false;
  for (let i = 0; i < options.length; i++) {
    let option = options[i];
    let value = await option.getAttribute("value");
    let label = await option.textContent();
    console.log(`Option ${i + 1}: Value = ${value}, Label = ${label}`);
    if (value.includes("red")) {
      ddstatus = true;
      break;
    }
  }
  await page.waitForTimeout(5000);
  await expect(ddstatus).toBeTruthy();
  console.log("Dropdown contains 'red' option: " + ddstatus);
});

test.only("Multiple select dropdown", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
  await page
    .locator("#animals")
    .selectOption([{ label: "Dog" }, { label: "Elephant" }]);
  await page.waitForTimeout(5000);

  // Verify the selected options
  const selectedOptions = await page
    .locator('#animals')
    .allTextContents();
  console.log("Selected options: " + selectedOptions.join(", "));
  
});
