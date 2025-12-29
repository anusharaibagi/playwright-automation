const {expect} = require('@playwright/test');
const { text } = require('stream/consumers');

class CartPage{

    constructor(page)
    {
        this.page = page,
        this.cartPage = page.locator('[routerlink *="cart"]')
        this.options = page.locator('.ta-results');
        this.placedOrderId = page.locator('.em-spacer-1 .ng-star-inserted');
    }

    async goToCart()
    {
        await this.cartPage.click();
    }

    async verifyAndCheckout(product)
    {
        // wait until all items are loaded:
        await this.page.waitForLoadState('networkidle');
        await this.page.locator('div li').last().waitFor();
        //Find the item in cart section:
        const status = await this.page.locator('h3',{hasText: product}).isVisible();
        expect(status).toBeTruthy();
        await this.page.locator('text = Checkout').click();
    }

    async fillDetailsAndPlaceOder(useremail)
    {
        await this.page.locator('[placeholder*="Country"]').pressSequentially('in',{delay:150});

        
        await this.options.last().waitFor(); //Must
        const countOptions = await this.options.locator('button').count();

        for (let i=0;i<countOptions;i++)
        {
            const text = await this.options.locator('button').nth(i).textContent();
            if(text === ' India')
            {
                await this.options.locator('button').nth(i).click();
                break;
            }
        }

        const cvcCode = this.page.locator('[class="field small"] input[class="input txt"]');
        await cvcCode.fill('290522222')

        const emails = this.page.locator('[class="user__name mt-5"] [type="text"]');
        await emails.first().waitFor()
        expect(emails.nth(0)).toHaveText(`${useremail}`);

        //Place the order
        await this.page.locator('a:has-text("Place Order ")').click();

        //Verify the order confirmation
        await this.page.waitForSelector('.hero-primary')
        expect(this.page.locator('.hero-primary')).toHaveText(' Thankyou for the order. ')
    }

    async fecthOrderId()
    {
        await this.placedOrderId.last().waitFor();
        const rawOrders = await this.placedOrderId.allTextContents();
        const orders = rawOrders.map(s => s.replace(/^\s*\|\s*/, '').replace(/\s*\|\s*$/, '').trim());
        //Else use .includes() method while comparing
        console.log(orders);
        return orders
    }
}

module.exports = {CartPage}