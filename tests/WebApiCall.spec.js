const{test,expect,request}= require('@playwright/test');
const {APiutils}=require('./Utils/APiutils')
const userDetails={userEmail: "nandhinimanickamm2@gmail.com", userPassword: "Larmika@123"}
const orderdetails={orders:[{country: "Argentina", productOrderedId: "6960eae1c941646b7a8b3ed3"}]}
let token;
let orderId;
let response;
test.beforeAll( async()=>

{
    const ApiContext=await request.newContext();
    const apiutils=new APiutils(ApiContext,userDetails)
    response=await apiutils.createOrder(orderdetails)
  
});

test("Client handle app",async({browser})=>
{
    
    const context = await browser.newContext({ viewport: null }); 
    const page=await context.newPage()
     await page.addInitScript(value =>{
        window.localStorage.setItem('token',value)

    },response.token);
   
      
      
     //view order
     await page.goto("https://rahulshettyacademy.com/client/")
      await page.locator("button[routerlink*='myorders']").click();
      await page.locator("tbody").waitFor();
      const rows= await page.locator("tbody tr") // parent tag
      for(let i=0;i< await rows.count();++i)
      {
        const rowOrderId=await rows.nth(i).locator("th").textContent();
      
       if (response.orderId.includes(rowOrderId))
   {
       await rows.nth(i).locator("button").first().click();
       break;
   }
}
const orderIdDetails =await page.locator(".col-text").textContent();
//await page.pause();
expect(response.orderId.includes(orderIdDetails)).toBeTruthy();
      
      

});