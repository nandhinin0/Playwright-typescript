const { test, expect } = require('@playwright/test')
test(("login page"), async ({ browser }) => {
  const context = await browser.newContext()
  const page = await context.newPage()
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
  const userName = page.locator("#userEmail");
  console.log(await page.title());
  await userName.type("nandhinimanickamm2@gmail.com ")
  await page.locator('#userPassword').type("Larmika@123")
  await page.locator('#login').click();
  //console.log(await page.locator('.card-body b').first().textContent());
  //await page.waitForLoadState('networkidle')
  // custom wait to display all the product
  await page.locator('.card-body b').first().waitFor();
  const titles = await page.locator('.card-body b').allInnerTexts()
  console.log(titles)




});