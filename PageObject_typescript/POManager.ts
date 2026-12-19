
import {LoginPage} from '../PageObject_typescript/LoginPage';
import {DashboardPage} from '../PageObject_typescript/DashboardPage';
import {CartPage} from '../PageObject_typescript/CartPage';
import {PlaceOrder} from '../PageObject_typescript/PlaceOrder';
import {OrderReview} from '../PageObject_typescript/OrderReview';
import { Page } from '@playwright/test';

export class POManager
{
    loginpage:LoginPage
    dashboardpage:DashboardPage
    cartpage:CartPage
    placeorder:PlaceOrder
    orderreview:OrderReview

    constructor(page:Page)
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