const{test,expect}= require('@playwright/test')

test("Client handle app",async({browser})=>
{
    const context = await browser.newContext({ viewport: null }); 
    const page=await context.newPage()
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
     const userName = page.getByPlaceholder("email@example.com"); 
     const productdetails=page.locator('.card-body')
     const productName="ZARA COAT 3"
     const email="nandhinimanickamm2@gmail.com"
      await page.getByPlaceholder("email@example.com").fill(email)
      await page.getByPlaceholder("enter your passsword").type("Larmika@123")
      await page.getByRole("button",{name:"Login"}).click();
      await page.waitForLoadState('networkidle')
      await page.locator('.card-body b').first().waitFor();
      await page.locator('.card-body').filter({hasText:'ZARA COAT 3'}).getByRole("button",{name:'Add to Cart'}).click();
      await page.getByRole("listitem").getByRole("button",{name:'Cart'}).click();
      
      await page.locator("div li").first().waitFor();
      await expect(page.getByText("ZARA COAT 3")).toBeVisible();
      
      //checkout
      await page.getByRole("button",{name:'Checkout'}).click();
    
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
      await expect(page.locator(".user__name [type='text']").first()).toHaveText(email)
      await page.locator(".actions a").click()
      await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ")
      const OrderId=await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
      console.log("order",OrderId)
      await page.locator("button[routerlink*='myorders']").click();
      await page.locator("tbody").waitFor();
      const rows= await page.locator("tbody tr") // parent tag
      for(let i=0;i< await rows.count();++i)
      {
        const rowOrderId=await rows.nth(i).locator("th").textContent();
        console.log("row",rowOrderId)
        if(OrderId.includes(rowOrderId) )
        {
          console.log("enter into loop")
          await rows.nth(i).locator("button").first().click();
          break;
        }
      }
      //await page.pause();
      
         const orderIdDetails = await page.locator(".col-text").textContent();
          expect(OrderId.includes(orderIdDetails)).toBeTruthy();
      //await page.pause()
      

});