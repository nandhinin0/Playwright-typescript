const {expect}=require('@playwright/test');
const {customtest}=require('./Utils/fixtures.js');
customtest("Custome fixture",async({authenticatedPage,createorder,testDataforOrder})=>
{
    //Login into the page,create order,view the order,history order
await authenticatedPage.goto("https://rahulshettyacademy.com/client")
 await authenticatedPage.locator("button[routerlink*='myorders']").click();
     await authenticatedPage.locator("tbody").waitFor();
     await expect(authenticatedPage.getByText(createorder.orderId)).toBeVisible()
     console.log(testDataforOrder.ProductName)

})