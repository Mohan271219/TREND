
export class Booking{
    constructor(page){
        this.page = page;
        this.fname = page.locator("//input[@name='first_name']");
        this.lname = page.locator("//input[@name='last_name']"); 
        this.address = page.locator("//textarea[@name='address']"); 
        this.cc=page.locator("//input[@name='cc_num']");
        this.cctype =page.locator("//select[@id='cc_type']");
        this.expiry= page.locator("//select[@id='cc_exp_month']",);
        this.exyear=page.locator("//select[@id='cc_exp_year']");
        this.cvv=page.locator("//input[@id='cc_cvv']");
        this.book=page.locator("//input[@name='book_now']");
        
}

async verifySearchPage() {
    await expect(this.page).toHaveURL("https://adactinhotelapp.com/BookHotel.php");
}

     async select(fnameinput,lnameinput,addresinput,ccinput,cctypeinput,exinput,exyinput,cvvinput){
        await this.fname.fill(fnameinput);
        await this.lname.fill(lnameinput);
        await this.address.fill(addresinput);
        await this.cc.fill(ccinput);
        await this.cctype.selectOption(cctypeinput);
        await this.expiry.selectOption(exinput);
        await this.exyear.selectOption(exyinput);
        await this.cvv.fill(cvvinput);
        await this.book.click();

     }

    

}






