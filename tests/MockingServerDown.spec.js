const {test,epxect,request} = require('@playwright/test')

test('Mocking blocking some url', async({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.route('**/*.css',route=>route.abort());
    // await page.route('**/*.{jpg,jpeg,png}',route=>route.abort());
    page.on('request', request=>console.log(request.url()));
    page.on('response', response=>console.log(response.url(), response.status()))
    const useremail = page.locator('#userEmail');
    const password = page.locator('#userPassword');
    const login = page.locator('#login');

    //CART PAGE
    await page.goto('https://rahulshettyacademy.com/client');

    await useremail.fill('anusharaibagi@gmail.com');
    await password.fill('Anusha@123');
    await login.click();

    await page.locator('button[routerlink="/dashboard/myorders"]').click()
})