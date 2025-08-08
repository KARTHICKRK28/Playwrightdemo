const{expect}=require('@playwright/test');
class Loginpage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator("#email1");
    this.passwordInput = page.locator("#password1");
    this.loginButton = page.locator('//button[text()="Sign in"]');
    this.siginbutton = page.locator('//h2[text()="Sign In"]');
  }

  async gotoLoginPage() {
    await this.usernameInput.fill("admin@email.com");
    await this.passwordInput.fill("admin@123");
    await this.loginButton.click();
  }

  async verifysignIn() {

    await expect(this.siginbutton).toBeVisible();
    await expect(this.siginbutton).toHaveText("Sign In");
    console.log("Sign In button is visible and has correct text");
  }
}
module.exports = Loginpage;
