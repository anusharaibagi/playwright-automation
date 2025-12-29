class LoginPage{

    constructor(page)
    {
        this.page = page,
        this.useremail = page.locator('#userEmail');
        this.password = page.locator('#userPassword');
        this.login = page.locator('#login');
    }

    async goTo()
    {
        await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    }

    async Login(useremail,password)
    {
        await this.useremail.fill(useremail);
        await this.password.fill(password);
        await this.login.click();
        await this.page.waitForLoadState('networkidle');
    }

}
module.exports = {LoginPage};