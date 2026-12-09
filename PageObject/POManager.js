
const { LoginPage } = require('../PageObject/LoginPage')
const { DashboardPage } = require('../PageObject/DashboardPage');
const { CartPage } = require('../PageObject/CartPage');
const { PlaceOrder } = require('../PageObject/PlaceOrder');
const { OrderReview } = require('../PageObject/OrderReview');
class POManager
{
    constructor(page)
    {
        this.loginpage= new LoginPage(page)
        this.dashboardpage = new DashboardPage(page)
        this.cartpage=new CartPage(page)
        this.placeorder=new PlaceOrder(page)
        this.orderreview=new OrderReview(page)

    }
    getLoginPage()
    {
        return this.loginpage
    }
    getDashboard()
    {
        return this.dashboardpage
    }
    getCartPage()
    {
        return this.cartpage
    }
    getPlaceorder()
    {
        return this.placeorder
    }
    getOderReview()
    {
        return this.orderreview
    }


}
module.exports={POManager}