
export class Logout{
    constructor(page){
        this.page=page;
        this.LogoutButton=page.locator("//input[@id='logout']");
    }
    async verifysearchpage(){
        await expect(this.page).toHaveURL("https://adactinhotelapp.com/BookingConfirm.php");
    }

     async logout() {
        await this.LogoutButton.click();
    }
}



