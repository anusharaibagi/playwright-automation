const {test,expect} = require ('@playwright/test')

test('Using browser conext object and login with Invalid cred', async({browser})=>{
    const context = await browser.newContext() // It will create new instance of specified browser in config file (just like incagnito mode if we don't inject any cookies)
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    await page.locator('#username').fill('rahulshetty');
    await page.locator('#password').fill('learning');
    await page.locator('//input[@class="btn btn-info btn-md"]').click();
    console.log("Incorrect credential scenario text: - ",await page.locator('div[style*="block"]').textContent());
    await expect(page.locator('div[style*="block"]')).toContainText('Incorrect');
});

test("Login with the empty credential",async({page})=>{
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    await page.locator('#username').fill('');
    await page.locator('#password').fill('');
    await page.locator('#signInBtn').click();
    await expect(page.locator('div[style*="none"]')).toContainText(/empty/i) // it will match for case insensitive
});
/**** For your reference
     * Selector	Meaning:
    div[style="display:block"]	- Exact match only
    div[style^="display"]	    - Starts with “display”
    div[style$="block"]	        - Ends with “block”
    div[style*="block"]	        - Contains “block” (yours)
*/

/**Some more regarding REGEX
 * await page.getByText(/^Hello/);      // starts with Hello
* await page.getByText(/world$/); */     // ends with world

// await page.getByText(/.*Login.*/i);  // contains Login (case-insensitive)

/* await page.getByRole('button', { name: /Submit|Next/ }); // Submit or Next
await expect(page).toHaveTitle(/Google/);
**/

test("Login with valid cred",async({page})=>{
    const username = page.locator('#username')
    const password = page.locator('#password')
    const signin = page.locator('#signInBtn')
    const userRadioBtn = page.locator('[value="user"]')
    const designationDropdown = page.locator('select.form-control')
    const termsCheckbox = page.locator('[type="checkbox"]')
    const prodTitles = page.locator('.card-body a')
    const blinkText = page.locator('[href *= "documents-request"]')

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    await username.fill('rahulshettyacademy')
    await password.fill('learning')
    await userRadioBtn.check();
    await page.locator('#okayBtn').click();
    console.log(await userRadioBtn.isChecked());
    expect(userRadioBtn).toBeChecked();
    await designationDropdown.selectOption('Consultant')
    await termsCheckbox.check()
    // await termsCheckbox.uncheck()
    expect(await termsCheckbox.isChecked()).toBeTruthy();

    expect(blinkText).toHaveAttribute("class","blinkingText")
    await signin.click()


    console.log("First product: ",await page.locator('.card-body a').nth(0).textContent()) // to fecth 1st element in the list

    console.log("All Products: ",await prodTitles.allTextContents()) // allTextContent won't wait until the elements are attached to DOM


})

test("Handling Child window or tab",async({browser})=>{
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const blinkLink = page.locator('[href *= "documents-request"]');

    const [page1] = await Promise.all([
        context.waitForEvent('page'),
        blinkLink.click()
    ]);

    const text = await page1.locator('[class="im-para red"]').textContent();

    const text2 = text.split('@')[1];
    const username = text2.split(" ")[0];

    await page.locator('#username').fill(username);
    console.log(username)
})

test.skip('Using page fixture', async({page})=>{
    await page.goto('https://www.google.com/');
    await page.waitForTimeout(2000)
    await expect(page).toHaveTitle(/.*oogle/)
})