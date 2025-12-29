const {Before,After, AfterStep,BeforeStep,Status} = require('@cucumber/cucumber');
const {chromium} = require ('@playwright/test');

Before(async function () {
    this.browser = await chromium.launch({headless:false});
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
});
    
BeforeStep(async function () {
    // This will execute before every steps
})

AfterStep(async function ({result}) {
    if(result.status === Status.FAILED){
        await this.page.screenshot({path:'screenshot1.png'});
    }
    // result will capture the result from that step and if it's failed then takes screenshot.
})

After(async function () {
    await this.context.close();
    await this.browser.close();
})

// Before/After will run for each test scenario automatically.
// Used world constructor which can be accessed by any test scenario and it's available globally