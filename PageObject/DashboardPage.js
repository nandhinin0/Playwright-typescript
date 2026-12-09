class DashboardPage {
    constructor(page) {
        this.productdetails = page.locator('.card-body')
        this.productname = page.locator('.card-body b')
        this.cart = page.locator("[routerlink*='/dashboard/cart']")

    }
    async searchproductAddCart(productName) {
        await this.productname.first().waitFor();
        const productname = await this.productname.allTextContents();
        console.log(productname)

        for (let i = 0; i < await this.productdetails.count(); i++) {
            if (await this.productdetails.nth(i).locator("b").textContent() === productName) {
                console.log(this.productdetails.nth(i).locator("b").textContent())
                await this.productdetails.nth(i).locator('text=Add to Cart').click();
                break;
            }
        }
      
    }
    async navigateToCart()
    {
          await this.cart.click();
    }
}
module.exports={DashboardPage}