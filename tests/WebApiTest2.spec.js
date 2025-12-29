const {test,expect,request} = require('@playwright/test')

let webContext;
test.beforeAll("Login to Lets Shop website", async({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/client/');
    const useremail = page.locator('#userEmail');
    const password = page.locator('#userPassword');
    const login = page.locator('#login');

    await useremail.fill('anusharaibagi@gmail.com');
    await password.fill('Anusha@123');
    await login.click();
    await page.waitForLoadState('networkidle'); // Very important
    await context.storageState({path:'state.json'});
    webContext = await browser.newContext({storageState:'state.json'});
});

test('Card body',async()=>{
    const page = await webContext.newPage()
    // await page.pause()
    await page.goto('https://rahulshettyacademy.com/client/');
    const products= await page.locator('.card-body:visible');
    const productCount= await products.count()
    console.log(productCount);
})
