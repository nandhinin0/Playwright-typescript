const{test,expect,request}= require('@playwright/test');
const {APiutils}=require('./Utils/APiutils')
const userDetails={userEmail: "nandhinimanickamm2@gmail.com", userPassword: "Larmika@123"}
const orderdetails={orders:[{country: "Argentina", productOrderedId: "6960eae1c941646b7a8b3ed3"}]}
const fakerespone={data: [], message: "No Orders"}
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
     //intercepting the network
     // get api response -{playwright fake response} - browser- render data to frontend UI
     await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
     async route=>
        {
            const response=await page.request.fetch(route.request())
              let body=JSON.stringify(fakerespone) //convert js object into json
            await route.fulfill(// send response to browser 
                {
                    response,
                    body,
                }
            ) 
            
        } );
       
     await page.locator("button[routerlink*='myorders']").click();
     await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*")
    
    
    console.log(await page.locator(".mt-4").textContent());
      

      
      

});