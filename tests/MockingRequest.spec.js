const {test,expect,request} = require('@playwright/test')

test('Mocking Request url',async({page})=>{
    const useremail = page.locator('#userEmail');
    const password = page.locator('#userPassword');
    const login = page.locator('#login');

    //CART PAGE
    const cartPage = page.locator('[routerlink *="cart"]')
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

    await useremail.fill('anusharaibagi@gmail.com');
    await password.fill('Anusha@123');
    await login.click();

    await page.locator('[routerlink*="myorders"]').click()

    await page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*',
        route=>route.continue({
            url:'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=691d63cd5008f2a919191e11'
        })
    )
    await page.locator('button:has-text("View")').first().click();
})