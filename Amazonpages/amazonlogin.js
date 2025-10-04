export class AmazonLoginPage{
    constructor(page){
        this.page = page;
        this.search = page.locator("//input[@id='twotabsearchtextbox']");
        this.searchbutton = page.locator("//input[@id='nav-search-submit-button']");
        
    }
    async gotoLoginPage(){
        await this.page.goto("https://www.amazon.in/");
    }

    async search(){
        await this.page.searchbutton.fill("nokia");

    }
}