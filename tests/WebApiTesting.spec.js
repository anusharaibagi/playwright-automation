const {test,expect,request} = require('@playwright/test')
const {ApiUtils} = require('../utils/ApiUtils')
const loginPayload = {userEmail:"anusharaibagi@gmail.com",userPassword:"Anusha@123"};
const orderPayload = {orders: [{country: "Switzerland", productOrderedId: "68a961719320a140fe1ca57c"}]};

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

    await page.locator('button[routerlink="/dashboard/myorders"]').click()

    const rows = page.locator('.table tbody tr');
    await rows.last().waitFor();
    const row_count = await rows.count();

    for (let i=0;i<row_count;i++)
    {
        const orderId = await rows.nth(i).locator('th').textContent();
        console.log("function returned order is", orderedId)
        if (orderId === orderedId)
        {
            await rows.nth(i).locator('button:has-text("View")').click();
            // break;
        }
    }
    

})
