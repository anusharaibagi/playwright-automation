class HomePage{
    constructor(page)
    {
        this.page = page,
        this.allProduct = page.locator('.card-body b')
        this.products = page.locator('.card-body')
        
    }

    async addToCart(product)
    {
        await this.page.waitForSelector('.card-body b') //Another way to wait for locator
        
        console.log('Once Network idle will fetch all products: ', await this.allProduct.allTextContents());
        
        const count = await this.products.count();
        for(let i=0;i<count;i++)
        {
            if (await this.products.nth(i).locator('b').textContent() === product)
            {
                await this.products.nth(i).locator('text = Add To Cart').click();
                break;
            }
    
        }
    }
}

module.exports = {HomePage}