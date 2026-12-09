const { test, expect } = require('@playwright/test');
const { POManager } = require('../PageObject/POManager');
const {customtest}=require("./Utils/test-base")
//Json->string->js object
const dataset=JSON.parse(JSON.stringify(require('./Utils/PlaceorderTestData.json')))
test.describe.configure({mode:'parallel'})
for(const data of dataset)
{


test(`@Web Client handle app for ${data.productName}`, async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage()
  const pomanager = new POManager(page)

  const loginpage =pomanager.getLoginPage()
  await loginpage.goto()
  await loginpage.validation_login(data.username, data.password)

  const dashboardpage = pomanager.getDashboard()
  await dashboardpage.searchproductAddCart(data.productName)
  await dashboardpage.navigateToCart()

  const cartpage = pomanager.getCartPage()
  await cartpage.visiblecartitem(data.productName)
  await cartpage.Checkout()

  const placeorder = pomanager.getPlaceorder()
  await placeorder.clickplaceorder(data.username)

  const orderreview = pomanager.getOderReview()
  const Orderid = await orderreview.getOrderID();
  await orderreview.viewmsgAndclickorder()
  await orderreview.vieworder(Orderid)


});
}
customtest(`Client handle app `, async ({ browser,testdatafororders }) => {
  const context = await browser.newContext();
  const page = await context.newPage()
  const pomanager = new POManager(page)

  const loginpage =pomanager.getLoginPage()
  await loginpage.goto()
  await loginpage.validation_login(testdatafororders.username, testdatafororders.password)

  const dashboardpage = pomanager.getDashboard()
  await dashboardpage.searchproductAddCart(testdatafororders.productName)
  await dashboardpage.navigateToCart()

  const cartpage = pomanager.getCartPage()
  await cartpage.visiblecartitem(testdatafororders.productName)
  await cartpage.Checkout()

  const placeorder = pomanager.getPlaceorder()
  await placeorder.clickplaceorder(testdatafororders.username)

  const orderreview = pomanager.getOderReview()
  const Orderid = await orderreview.getOrderID();
  await orderreview.viewmsgAndclickorder()
  await orderreview.vieworder(Orderid)


});