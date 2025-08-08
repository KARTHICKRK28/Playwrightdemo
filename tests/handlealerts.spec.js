import { test, expect } from "@playwright/test";

test("Handle alerts", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/");
  await page.click("text=JavaScript Alerts");

  page.on("dialog", async (dialog) => {
    expect(dialog.type()).toBe("alert");
    expect(dialog.message()).toBe("I am a JS Alert");
    await dialog.accept();
    await expect(page.locator("#result")).toHaveText(
      "You successfully clicked an alert"
    );
    console.log("Alert accepted");
  });

  await page.click("button:has-text('Click for JS Alert')");
});

test("Handle confirmation alerts", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/");
  await page.click("text=JavaScript Alerts");

  page.on("dialog", async (dialog) => {
    expect(dialog.type()).toBe("confirm");
    expect(dialog.message()).toBe("I am a JS Confirm");
    await dialog.accept();
    await expect(page.locator("#result")).toHaveText("You clicked: Ok");
    console.log("Confirmation alert accepted");
  });

  await page.click("button:has-text('Click for JS Confirm')");
});

test("Handle prompt alerts", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/");
  await page.click("text=JavaScript Alerts");

  page.on("dialog", async (dialog) => {
    expect(dialog.type()).toBe("prompt");
    expect(dialog.message()).toBe("I am a JS prompt");
    await dialog.accept("Chandini Tamilrasan");
    await expect(page.locator("#result")).toHaveText(
      "You entered: Chandini Tamilrasan"
    );
    console.log("Prompt alert accepted with input");
  });

  await page.click("button:has-text('Click for JS Prompt')");
});
