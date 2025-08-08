import{test,expect} from "@playwright/test";
const Loginpage = require("./pages/loginpage.js");
const Homeepage=require("./pages/homepage.js");

test("Login Application Test", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://freelance-learn-automation.vercel.app/login");


  const login=new Loginpage(page);
  await login.gotoLoginPage();

    const homepage = new Homeepage(page);
    await homepage.homepage();
    await homepage.clickManage();
    await homepage.clickLogout();  
    await login.verifysignIn();
})
 