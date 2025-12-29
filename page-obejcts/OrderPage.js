const {expect} = require('@playwright/test')

class OrderPage{
    constructor(page)
    {
        this.page = page,
        this.orderPage = this.page.locator('button[routerlink="/dashboard/myorders"]')
    }

    async goTo()
    {
        this.orderPage.click()
    }

    async validateFinalOderId(orders)
    {
        const rows = this.page.locator('.table tbody tr');
        await rows.last().waitFor();
        const row_count = await rows.count();
        let finalOrderViewed;
        for(const order of orders)
        {
            // const orderedId = await order.textContent()
            for (let i=0;i<row_count;i++)
            {
                const orderId = await rows.nth(i).locator('th').textContent();
                if (orderId === order)
                {
                    await rows.nth(i).locator('button:has-text("View")').click();
                    finalOrderViewed = orderId;
                    break;
                }
            }
        }
        
        await expect(this.page.locator('.col-md-6 .col-text')).toHaveText(finalOrderViewed);
    }
}

module.exports = {OrderPage}