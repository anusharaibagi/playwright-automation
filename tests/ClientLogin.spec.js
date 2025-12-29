const {test,expect} = require ('@playwright/test')

// test.skip("Do Registration",async({page})=>{
//     const firstname = page.locator('#firstName');
//     const lastName = page.locator('#lastName');
//     const gender = page.locator('input[value="Female"]');
//     const email = page.locator('#userEmail');
//     const phno = page.locator('#userMobile');
//     const occupation = page.locator('select[formcontrolname="occupation"]');
//     const userPassword = page.locator('#userPassword');
//     const confirmPasswrod = page.locator('#confirmPassword');
//     const ageValidation = page.locator('input[type="checkbox"]')
//     const login = page.locator('#login');

//     await page.goto('https://rahulshettyacademy.com/client/#/auth/register');
//     await firstname.fill('Anusha');
//     await lastName.fill('Raibagi');
//     await gender.check();
//     await email.fill('anusha@gmail.com');
//     await phno.fill('1123456789')

//     await occupation.selectOption('Student')
//     await userPassword.fill('Anusha@123');
//     await confirmPasswrod.fill('Anusha@123');
//     await ageValidation.check()

//     await login.click()
//     await page.waitForTimeout(2000);
//     const success_message = page.locator('div[class="login-wrapper my-auto p-5 ng-star-inserted"] h1')
//     await expect(success_message).toContainText('Account Created Successfully')
//     console.log('Success Message: ', await success_message.textContent())
//     await page.waitForTimeout(3000);

// })

test("Login to Lets Shop website", async({page})=>{
    const useremail = page.locator('#userEmail');
    const password = page.locator('#userPassword');
    const login = page.locator('#login');

    //CART PAGE
    const cartPage = page.locator('[routerlink *="cart"]')
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

    await useremail.fill('anusharaibagi@gmail.com');
    await password.fill('Anusha@123');
    await login.click();
    // await page.waitForTimeout(2000);

    const allProduct = page.locator('.card-body b')
    // console.log('Extracting 1st Product - ', await allProduct.nth(0).textContent())

    //If we want to fetch all products, allTextContent() won't wait until all products attached to the DOM, that feature is not provided by playwright for this particular method, so we do below:

    // await page.waitForLoadState('networkidle')
    // await page.locator('.card-body b').first().waitFor() //Just another way to wait for elements
    await page.waitForSelector('.card-body b') //Another way to wait for locator

    console.log('Once Network idle will fetch all products: ', await allProduct.allTextContents());

    const products = page.locator('.card-body')
    const count = await products.count();
    const expectProduct = 'ZARA COAT 3';
    for(let i=0;i<count;i++)
    {
        if (await products.nth(i).locator('b').textContent() === expectProduct)
        {
            await products.nth(i).locator('text = Add To Cart').click();
            break;
        }

    }

    //Going to Cart page
    await cartPage.click();

    // wait until all items are loaded:
    await page.waitForSelector('div li');
    //Find the item in cart section:
    const status = await page.locator('h3:has-text("ZARA COAT 3")').isVisible();
    expect(status).toBeTruthy();
    
    await page.locator('text = Checkout').click();

    await page.locator('[placeholder*="Country"]').pressSequentially('in',{delay:150});

    const options = page.locator('.ta-results');
    await options.last().waitFor(); //Must
    const countOptions = await options.locator('button').count();

    for (let i=0;i<countOptions;i++)
    {
        const text = await options.locator('button').nth(i).textContent();
        if(text === ' India')
        {
            await options.locator('button').nth(i).click();
            break;
        }
    }

    const cvcCode = page.locator('[class="field small"] input[class="input txt"]');
    await cvcCode.fill('290522222')

    const emails = page.locator('[class="user__name mt-5"] [type="text"]');
    await emails.first().waitFor()
    expect(emails.nth(0)).toHaveText('anusharaibagi@gmail.com');

    //Place the order
    await page.locator('a:has-text("Place Order ")').click();
    
    //Verify the order confirmation
    await page.waitForSelector('.hero-primary')
    expect(page.locator('.hero-primary')).toHaveText(' Thankyou for the order. ')

    const orderIds = page.locator('.em-spacer-1 .ng-star-inserted');
    await orderIds.last().waitFor();
    const countOrderId = await orderIds.count();

    // const orders= await orderIds.allTextContents().map(s=>s.replace(/^\s*\|\s*/, '').replace(/\s*\|\s*$/, '').trim());

    const rawOrders = await orderIds.allTextContents();
    const orders = rawOrders.map(s => s.replace(/^\s*\|\s*/, '').replace(/\s*\|\s*$/, '').trim());
    //Else use .includes() method while comparing

    console.log(orders);
    // for(let i=0;i<countOrderId;i++)
    // {
    //     console.log('OderIds\n',await orderIds.nth(i).textContent())
    // }

    await page.locator('button[routerlink="/dashboard/myorders"]').click()

    const rows = page.locator('.table tbody tr');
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

    
    await expect(page.locator('.col-md-6 .col-text')).toHaveText(finalOrderViewed);
    
})

