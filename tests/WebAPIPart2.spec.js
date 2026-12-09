const{test,expect}= require('@playwright/test');
const path = require('node:path');
let webContext;
test.beforeAll(async({browser})=>
{
    const context = await browser.newContext(); 
    const page=await context.newPage()
    await page.goto("https://rahulshettyacademy.com/client")
     
      await page.locator("#userEmail").fill("nandhinimanickamm2@gmail.com")
      await page.locator('#userPassword').fill("Larmika@123")
      await page.locator('#login').click();
      await page.waitForLoadState('networkidle')
      await context.storageState({path:'state.json'})
      webContext=await browser.newContext({storageState:'state.json'})
})


test("Client handle app",async({})=>
{
    const page=await webContext.newPage()
    await page.goto("https://rahulshettyacademy.com/client")
     const productdetails=page.locator('.card-body')
     const productName="ZARA COAT 3"

      const productname=await page.locator('.card-body b').allTextContents();
      console.log(productname)
      const count=await productdetails.count();
      console.log(count)
      //add to cart

      for(let i=0;i<count;i++)
      {
        if(await productdetails.nth(i).locator("b").textContent() === productName)
        {
            console.log(productdetails.nth(i).locator("b").textContent())
            await productdetails.nth(i).locator('text=Add to Cart').click();
            break;
        }
      }
      await page.locator("[routerlink*='/dashboard/cart']").click();
      await page.locator("div li").first().waitFor();
      const bool =await page.locator('h3:has-text("ZARA COAT 3")').isVisible()
      console.log(bool)
      await expect(bool).toBeTruthy();
      //checkout
      await page.locator("text=Checkout").click();
      // dynamic dropdown
      await page.locator('[placeholder*="Select"]').pressSequentially("ind")
      const dropdown= await page.locator('.ta-results')
      await dropdown.waitFor();
      const options=await dropdown.locator("button").count();
      console.log(options)
      for(let i=0;i< options;i++)
      {
        const text=await dropdown.locator("button").nth(i).textContent()
        console.log(text)
        if( text ===" India")
        {
            await dropdown.locator("button").nth(i).click();
            break;
        }
      }
      await expect(page.locator(".user__name [type='text']").first()).toHaveText("nandhinimanickamm2@gmail.com")
      await page.locator(".actions a").click()
      await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ")
      const OrderId=await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
      //console.log(OrderId)
      await page.locator("button[routerlink*='myorders']").click();
      await page.locator("tbody").waitFor();
      const rows= await page.locator("tbody tr") // parent tag
      for(let i=0;i< await rows.count();++i)
      {
        const rowOrderId=await rows.nth(i).locator("th").textContent();
        console.log(rowOrderId)
        if(OrderId.includes(rowOrderId))
        {
          await rows.nth(i).locator("button").first().click();
          break;
        }
      }
      await page.pause();
      
         const orderIdDetails = await page.locator(".col-text").textContent();
   expect(OrderId.includes(orderIdDetails)).toBeTruthy();
      //await page.pause()
      

});