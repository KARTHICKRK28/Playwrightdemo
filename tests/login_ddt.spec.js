import { test, expect } from "@playwright/test";
const testdata = JSON.parse(JSON.stringify(require("../testdata login.json")));

test.describe("Data-Driven Testing for Login", () => {

for (const data of testdata) {
    test(`Login with user ${data.username}`, async ({ browser }) => {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto("https://freelance-learn-automation.vercel.app/login");

        await page.locator("//input[@id='email1']").fill(data.username);
        await page.locator("//input[@id='password1']").fill(data.password);

        await page.pause();
    });
}
}
);             

