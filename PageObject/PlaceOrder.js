const{expect}=require('@playwright/test')
class PlaceOrder {
    constructor(page) {
        this.page = page;
    }
    async clickplaceorder(username) {

        // dynamic dropdown
        await this.page.locator('[placeholder*="Select"]').pressSequentially("ind")
        const dropdown = await this.page.locator('.ta-results')
        await dropdown.waitFor();
        const options = await dropdown.locator("button").count();
        console.log(options)
        for (let i = 0; i < options; i++) {
            const text = await dropdown.locator("button").nth(i).textContent()
            console.log(text)
            if (text === " India") {
                await dropdown.locator("button").nth(i).click();
                break;
            }
        }
        await expect(this.page.locator(".user__name [type='text']").first()).toHaveText(username)
        await this.page.locator(".actions a").click()
    }
}module.exports={PlaceOrder}

