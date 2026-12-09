//import the test paskage
const {test, expect}= require('@playwright/test')

// creating test case
/*
test("First test case",function()
{
    // include await for every step to avoid aynchronus
});*/

//another way to creating test case with anamoyus function

test("Browser test case",async ({browser})=>
{
  
    // include await for every step to avoid aynchronus
    const context = await browser.newContext() // create fresh instance without have cookies or proxy
    const page=await context.newPage() // create new webpage
      const userName = page.locator('#username');
    //const passWord= page.locator('[name ="password"]');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
      console.log(await page.title());
      // css       type or fill to enter the message in editbox
      await userName.type("rahulshettyacademy ")
      await page.locator('[name ="password"]').type("Learning")
      await page.locator('#signInBtn').click();
      // extract the content
      console.log(await page.locator('[style*="block"]').textContent());
      // assertion to check text there or not
      await expect( page.locator('[style*="block"]')).toContainText("Incorrect")
      // clear the text 
      await page.locator('#username').fill("")
      await page.locator('[name ="password"]').fill("")
      await page.locator('#username').fill('rahulshettyacademy')
      await page.locator('[name ="password"]').fill("Learning@830$3mK2")
      await page.locator('#signInBtn').click();
      console.log("button clicked")

     
    });

// using page fixtures
test("Page test case",async ({page})=>
{
  
    await page.goto("https://google.com");
    console.log(await page.title());
    await expect(page).toHaveTitle("Google")
});

