export class SelectHotel{
    constructor(page){
        this.page = page;
        this.rbutton = page.locator("//input[@name='radiobutton_0']");
        this.continue = page.locator("//input[@id='continue']");
        
}

async verifySearchPage() {
    await expect(this.page).toHaveURL("https://adactinhotelapp.com/SelectHotel.php");
}
     async SelectHotel(){
        await this.rbutton.click();
        await this.continue.click();
     }
}