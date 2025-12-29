const {test} = require ('@playwright/test');
const dataset = require('../utils/TestData.json');
const {POManager} = require('../page-obejcts/POManager');

for(const data of dataset)
{
    test(`@Web Client App test for ${data.product}`, async({page})=>{
        
        const poManager = new POManager(page)
        const loginPage = poManager.getLoginPage();
        await loginPage.goTo();
        await loginPage.Login(data.useremail,data.password);
        
        //HOME PAGE
        const homePage = poManager.getHomePage();
        await homePage.addToCart(data.product);

        //CART PAGE
        const cartPage = poManager.getCartPage();
        await cartPage.goToCart();
        await cartPage.verifyAndCheckout(data.product);
        await cartPage.fillDetailsAndPlaceOder(data.useremail);
        const orders = await cartPage.fecthOrderId()
        
        //ORDER PAGE
        const orderPage = poManager.getOrderPage();
        await orderPage.goTo();
        await orderPage.validateFinalOderId(orders);
        
    });
}
