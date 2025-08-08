import { test, expect } from "@playwright/test";

test.skip("Handle frames", async ({ page }) => {
  await page.goto("https://docs.oracle.com/javase/8/docs/api/");
  const iframe=await page.frameLocator("//frame[@name='packageListFrame']");
  await iframe.locator("//a[text()='java.applet']").click();
  await page.pause();
 
});

test.skip("Handle frames's", async ({ page }) => {  
  await page.goto("https://the-internet.herokuapp.com/iframe");
  const frame = page.frameLocator("#mce_0_ifr");
  await frame.locator("#tinymce");
  await expect(frame.locator("#tinymce")).toHaveText("Your content goes here.");
  await page.locator("//button[@class='tox-notification__dismiss tox-button tox-button--naked tox-button--icon']").click();
  console.log("Text captured in the iframe successfully");
});

test("Handle RIGHT frame properly", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/nested_frames");

  // Switch to the top frame first
  const frameTop = page.frameLocator("frame[name='frame-top']");

  // Then access the RIGHT frame inside that
  const frameRight = frameTop.frameLocator("frame[name='frame-right']");

  // Now assert the text inside the right frame
  await expect(frameRight.locator("body")).toHaveText("RIGHT");

  console.log("Text captured from the RIGHT frame successfully");
});


