import { Locator, Page,expect,test } from '@playwright/test';
export class CartPage {
    page:Page
    cartitem:Locator
    checkout:Locator

    constructor(page:Page) {
        this.page = page;
        this.cartitem = page.locator("div li")
        this.checkout = page.locator("text=Checkout")

    }
    async visiblecartitem(productName:string) {
        await this.cartitem.first().waitFor();
        const text=await this.getProductLocator(productName)
        console.log(text)
        const bool = await text.isVisible()
        console.log(bool)
        await expect(bool).toBeTruthy();

    }
    async Checkout() {
        //checkout
        await this.checkout.click();
    }
    getProductLocator(productName:string)
    {
        return this.page.locator("h3:has-text('"+productName+"')");
    }

}
module.exports = { CartPage }