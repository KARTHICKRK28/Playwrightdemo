const { expect } = require('@playwright/test');
class Homepage{

    constructor(page){
        this.page = page;
        this.menuicon = page.locator("//img[@alt='menu']");
        this.manage= page.locator("//div[@class='nav-menu-item-manage']/span[text()='Manage']");
        this.logoutButton = page.locator("//button[normalize-space()='Sign out']");
    }

    async homepage() {
        await this.menuicon.click();
        await this.page.waitForTimeout(2000); // Wait for the menu to open
    }

    async clickManage() {
        
        await this.page.waitForTimeout(2000); // Wait for the manage menu to open
        await expect(this.manage).toBeVisible();
    }
    async clickLogout() {
        await this.logoutButton.click();
    }
}

module.exports = Homepage;