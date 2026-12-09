const {test,expect}=require('@playwright/test')
test("PopUPHandleFrame",async({page})=>{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
    /*
    await page.goto("https://www.google.com/")
    await page.goBack()
    await page.goForward()
    */
   await expect(page.locator('#displayed-text')).toBeVisible()
   await page.locator("#hide-textbox").click()
   await expect(page.locator('#displayed-text')).toBeHidden()
   //popup 
   page.on('dialog',dialog=>dialog.accept())
   await page.locator('#confirmbtn').click()
   await page.locator("#mousehover").hover();
   const framepage=await page.frameLocator("#courses-iframe")
   await framepage.locator("li a[href*='lifetime-access']:visible").click()




})