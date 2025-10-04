export class SearchHotel {
    constructor(page) {
        this.page = page;
        this.locationDropdown = this.page.locator("//select[@name='location']");
        this.hotelsDropdown = this.page.locator("//select[@name='hotels']");
        this.roomTypeDropdown = this.page.locator("//select[@name='room_type']");
        this.noOfRoomsDropdown = this.page.locator("//select[@name='room_nos']");
        this.checkInDateField = this.page.locator("//input[@name='datepick_in']");
        this.checkOutDateField = this.page.locator("//input[@name='datepick_out']");
        this.adultPerRoomDropdown = this.page.locator("//select[@name='adult_room']");
        this.childPerRoomDropdown = this.page.locator("//select[@name='child_room']");
        this.searchButton = this.page.locator('//input[@id="Submit"]');
    }

    // async verifySearchPage() {
    //     // Assert that the URL contains 'SearchHotel.php' to confirm navigation.
    //     await expect(this.page).toHaveURL("https://adactinhotelapp.com/SearchHotel.php");
    //}

    // async searchpage(location,hotelName,roomType,rooms,checkindate,checkoutdate,adults,children ) {
    //     await this.locationDropdown.selectOption({label:location});
    //     await this.hotelsDropdown.selectOption({label:hotelName});
    //     await this.roomTypeDropdown.selectOption({label:roomType});
    //     await this.noOfRoomsDropdown.selectOption({label:rooms});
    //     await this.checkInDateField.fill(checkindate);
    //     await this.checkOutDateField.fill(checkoutdate);
    //     await this.adultPerRoomDropdown.selectOption({label:adults});
    //     await this.childPerRoomDropdown.selectOption({label:children});
    //     //await this.searchButton.click();
    // }
async selectlocation(location ) {
        await this.locationDropdown.selectOption({label:location});
}
    async selectHotels(hotelName) {
        await this.hotelsDropdown.selectOption({label:hotelName});
    }

    async selectRoomType(roomType) {
        await this.roomTypeDropdown.selectOption({label:roomType});
    }

    async selectNumberOfRooms(rooms) {
        await this.noOfRoomsDropdown.selectOption({label:rooms});
    }

    async enterCheckInDate(checkindate) {
        await this.checkInDateField.fill(checkindate);
    }

    async enterCheckOutDate(checkoutdate) {
        await this.checkOutDateField.fill(checkoutdate);
    }

    async selectAdultsPerRoom(adults) {
        await this.adultPerRoomDropdown.selectOption({label:adults});
    }

    async selectChildrenPerRoom(children) {
        await this.childPerRoomDropdown.selectOption({label:children});
    }

    async clickSearchButton() {
        await this.searchButton.click();
    } 
}
