const { expect } = require('@playwright/test')
class OrderReview {
    
    constructor(page) {
        this.page = page
        
    }
    async viewmsgAndclickorder() {
        await expect(this.page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ")
    
        await this.page.locator("button[routerlink*='myorders']").click();
       
        

    }
    getOrderID()
    {
        return this.page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    }
    async vieworder(OrderId) {
        console.log("Array",OrderId)
         await this.page.locator("tbody").waitFor();
        const rows = await this.page.locator("tbody tr") // parent tag
        for (let i = 0; i < await rows.count(); ++i) {
            const rowOrderId = await rows.nth(i).locator("th").textContent();
            //console.log(rowOrderId)
            if (String(OrderId).includes(rowOrderId)) {
                await rows.nth(i).locator("button").first().click();
                break;
            }
        }
        const orderIdDetails = await this.page.locator(".col-text").textContent();
        expect(OrderId.includes(orderIdDetails)).toBeTruthy();
    }

}
module.exports = { OrderReview }