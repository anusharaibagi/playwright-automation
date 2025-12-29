const {test,expect,request} = require('@playwright/test')
const {ApiUtils} = require('../utils/ApiUtils')
const loginPayload = {userEmail:"anusharaibagi@gmail.com",userPassword:"Anusha@123"};
const orderPayload = {orders: [{country: "Switzerland", productOrderedId: "68a961719320a140fe1ca57c"}]};
const fakePayloadOrders = {data:[],message:"No Orders"}

let token;
let orderedId;

test.beforeAll(async()=>{
   const apiContext = await request.newContext();
   let apiUtils = new ApiUtils(apiContext,loginPayload)
   token =  await apiUtils.getToken()
   orderedId = await apiUtils.createOrder(orderPayload);
   // Order API
})

test("Login to Lets Shop website", async({page})=>{
    await page.addInitScript(value=>{
        window.localStorage.setItem('token',value)
    },token)

    await page.goto('https://rahulshettyacademy.com/client');

    // await useremail.fill('anusharaibagi@gmail.com');
    // await password.fill('Anusha@123');
    // await login.click();
    // await page.waitForTimeout(2000);

    //Intercepting the response - API - Reponse - |||{Playwright Intercept(mocks) Response} -Browser - Displays users
    await page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/690b3361f669d6cb0a43820a',
        async route=>{
            const response = await page.request.fetch(route.request());
            const body = JSON.stringify(fakePayloadOrders)
            route.fulfill(
                {
                    response,
                    body
                }
            )
        }

    )
    await page.locator('button[routerlink="/dashboard/myorders"]').click()
    await page.waitForLoadState('networkidle')
    expect(await page.locator('.mt-4').textContent()).toBe(' You have No Orders to show at this time. Please Visit Back Us ')
    const rows = page.locator('.table tbody tr');
    await rows.last().waitFor();
    const row_count = await rows.count();
    await page.pause()

    for (let i=0;i<row_count;i++)
    {
        const orderId = await rows.nth(i).locator('th').textContent();
        console.log("function returned order is", orderedId)
        if (orderId === orderedId)
        {
            await rows.nth(i).locator('button:has-text("View")').click();
            await page.pause();
            // break;
        }
    }
    

})
