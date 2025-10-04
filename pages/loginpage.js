export class LoginPage{
    constructor(page){
        this.page = page;
        this.username = page.locator("//input[@id='username']");
        this.password = page.locator("//input[@id='password']");
        this.loginbtn = page.locator("//input[@id='login']");
    }

    async navigate(){
        await this.page.goto("https://adactinhotelapp.com/");
    }

    async login(usernameinput, passwordinput){
        await this.username.fill(usernameinput);
        await this.password.fill(passwordinput);
        
    }
   async loginButton(){
    await this.loginbtn.click();
   }
}