const {test,expect} = require('@playwright/test')

test('Handling Frames', async({page})=>{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    const framPage = page.frameLocator('#courses-iframe')
    await framPage.locator('nav a[href*="learning-paths"]').click()
})