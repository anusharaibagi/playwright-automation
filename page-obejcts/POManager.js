const { CartPage } = require("./CartPage")
const { HomePage } = require("./HomePage")
const { LoginPage } = require("./LoginPage")
const { OrderPage } = require("./OrderPage")

class POManager{

    constructor(page){
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.homePage = new HomePage(this.page);
        this.cartPage = new CartPage(this.page);
        this.orderPage = new OrderPage(this.page);
    }

    getLoginPage(){
        return this.loginPage;
    }

    getHomePage(){
        return this.homePage;
    }

    getCartPage(){
        return this.cartPage;
    }

    getOrderPage(){
        return this.orderPage;
    }
}

module.exports = {POManager};