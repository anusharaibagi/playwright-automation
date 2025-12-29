const {test,expect} = require('@playwright/test')

test('Handling Alert Pop up',async({page})=>{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    page.on('dialog', dialog=> dialog.accept());
    await page.locator('#confirmbtn').click();
})