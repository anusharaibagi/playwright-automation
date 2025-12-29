const {Given,When,Then} = require('@cucumber/cucumber')
const {expect} = require('@playwright/test')
const {POManager} = require('../../page-obejcts/POManager')

Given('user login with {string} and {string}', async function (useremail, password) {
    // Write code here that turns the phrase above into concrete actions
        this.poManager = new POManager(this.page)
        this.useremail = useremail
        const loginPage = this.poManager.getLoginPage();
        await loginPage.goTo();
        await loginPage.Login(this.useremail,password);

        await this.page.waitForLoadState('networkidle');
});

When('user add {string} to the cart',  async function (product) {
    // Write code here that turns the phrase above into concrete actions
    const homePage = this.poManager.getHomePage();
    await homePage.addToCart(product);

    await this.page.waitForLoadState('networkidle');
});

Then('verify {string} is displayed in the cart',{ timeout: 10 * 1000 },
     async function (product1) {
        // Write code here that turns the phrase above into concrete actions
        const cartPage = this.poManager.getCartPage()
        this.cartPage = cartPage;
        await this.cartPage.goToCart();
        await this.cartPage.verifyAndCheckout(product1);
    });

When('user enter valid details and place the order', async function () {
    // Write code here that turns the phrase above into concrete actions
    await this.cartPage.fillDetailsAndPlaceOder(this.useremail);   
 });

Then('verify order is present in the order history', async function () {
    // Write code here that turns the phrase above into concrete actions
    const orders = await this.cartPage.fecthOrderId()
    const orderPage = this.poManager.getOrderPage();
    await orderPage.goTo();
    await orderPage.validateFinalOderId(orders);
});




