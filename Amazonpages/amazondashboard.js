export class DashBoard{
    constructor(page){
        this.page = page;
        this.results = page.locator("//span[contains(text(),'Single SIM Keypad Phone with Built-in UPI Payments')]");
        
    }

}




("//select[@name='location']");
        this.hotel = page.locator("//select[@name='hotels']");
        this.room = page.locator("//select[@name='room_type']");
        this.noroom =page.locator("//select[@name='room_nos']");
        this.checkin =page.locator("//input[@name='datepick_in']");
        this.checkout =page.locator("//input[@name='datepick_out']");
        this.aperroom =page.locator("//select[@name='adult_room']");
        this.chroom =page.locator("//select[@name='child_room']");
        this.search =page.locator("//input[@type='submit']");
    }



    Given navigate to Adactin search hotel app
When select location "Sydney"
And select hotels "Hotel Creek"
And select room type "Double"
And number of rooms "3 - Three"
And check in date "27/12/2025"
And check out date "30/12/2025"
And adult per room "2 - Two"
And child per room "0 - None"
Then click search btn
