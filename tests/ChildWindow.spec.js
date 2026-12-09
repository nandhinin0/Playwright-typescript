const {test, expect}= require('@playwright/test')
test("@Child window handle", async({browser})=>
{
    const context = await browser.newContext() // create fresh instance without have cookies or proxy
    const page=await context.newPage()
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    const documentlink = page.locator('a[href*="documents-request"]')
    await expect(documentlink).toHaveAttribute('class',"blinkingText")
    

// parallel execution  create promise all array -iterate untill it retrun fullfill the value
    const [newpage] = await Promise.all([
    context.waitForEvent('page'), // returns new page variable
    documentlink.click()])
    const text=await newpage.locator('.im-para.red').textContent();
    console.log(text)
    const arraytext=text.split("@")
    const domain=arraytext[1].split(" ")[0]
    //console.log(domain)
    await page.locator('#username').type(domain)
    //await page.pause();
    console.log(await page.locator('#username').inputValue())
    

});
