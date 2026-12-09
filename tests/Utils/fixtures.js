const { test, request } = require('@playwright/test')
const { APiutils } = require('./APiutils')

const userDetails = { userEmail: "nandhinimanickamm2@gmail.com", userPassword: "Larmika@123" }
const orderdetails = { orders: [{ country: "Argentina", productOrderedId: "6960eae1c941646b7a8b3ed3" }] }

exports.customtest = test.extend({
    authenticatedPage: async ({ browser }, use) => {
        const context = await browser.newContext({ viewport: null });
        const page = await context.newPage()
        await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
        await page.locator("#userEmail").type("nandhinimanickamm2@gmail.com")
        await page.locator('#userPassword').type("Larmika@123")
        await page.locator('#login').click();
        await page.waitForLoadState('networkidle')
        await use(page) // return all the info into page fixture 
        // tear down
        await context.close()
    },
    createorder: async ({ }, use) => {
        const ApiContext = await request.newContext();
        const apiutils = new APiutils(ApiContext, userDetails)
        const response = await apiutils.createOrder(orderdetails)
        await use(response)
        // tear down
        await ApiContext.dispose()

    }, 
    testDataforOrder:{
        ProductName:'Addidas Original'
    }

});
