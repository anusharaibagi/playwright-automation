const {test,expect} = require('@playwright/test')

test('Handling Calendar',async({page})=>{
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/offers');

    const date = 5;
    const month = 6;
    const year = 2026;

    await page.locator('.react-date-picker__calendar-button__icon').click();
    await page.locator('.react-calendar__navigation__label').click();
    await page.locator('.react-calendar__navigation__label').click();

    await page.locator('.react-calendar__decade-view__years__year').getByText(String(year)).click();
    await page.locator('.react-calendar__year-view__months__month').nth(month-1).click();
    const datechar = String(date)
    await page.locator('abbr:has-text("5")').first().getByText(datechar,{exact:true}).click();

})