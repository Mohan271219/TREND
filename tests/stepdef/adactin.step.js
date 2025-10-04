import { Given, When, Then } from "@cucumber/cucumber";
import { LoginPage } from "../../pages/loginpage.js";
import { SearchHotel } from "../../pages/searchhotel.js";


// import { expect } from "@playwright/test";


let loginPage;
let hotelbooking;


Given('navigate to Adactin hotel app', async function () {
    loginPage = new LoginPage(this.page);
    hotelbooking = new SearchHotel(this.page);
    await loginPage.navigate();
});

When('enter username and password', async function () {
    await loginPage.login("Adminmohan27", "Mohan@123");
});

Then('click login btn', async function () {
    await loginPage.loginButton();
});

// When('select location',async function () {

// await hotelbooking.searchpage("Brisbane","Hotel Creek","Deluxe","2 - Two","27/12/2025","30/12/2025","2 - Two","0 - None");
// });

When('select location',async function () {

await hotelbooking.selectlocation("Brisbane")
});
When('select hotels',async function () {

await hotelbooking.selectHotels("Hotel Creek")
});
When('select room type ',async function () {

await hotelbooking.selectRoomType("Deluxe")
});
When('number of rooms',async function () {

await hotelbooking.selectNumberOfRooms("2 - Two")
});
When('check in date ',async function () {

await hotelbooking.enterCheckInDate("25/9/2025")
});
When('check out date ',async function () {

await hotelbooking.enterCheckOutDate("29/9/2025")
});

When('adult per room',async function () {

await hotelbooking.selectAdultsPerRoom("2 - Two")
});
When('child per room',async function () {

await hotelbooking.selectChildrenPerRoom("1 - One")
});
Then('click search btn',async function () {
       await hotelbooking.clickSearchButton(); 
});





// When('select hotels',async function () {
//        await hotelbooking.SearchHotel("Hotel Sunshine");    
//          });

// When('select room type',async function () {
//          await hotelbooking.SearchHotel("Deluxe");  
//          }); 
         
// When('number of rooms',async function () {
//           await hotelbooking.SearchHotel("2 - Two"); 
//          });         

// When('check in date',async function () {
//            await hotelbooking.SearchHotel("27/12/2025");
//          });         

// When('check out date',async function () {
//           await hotelbooking.SearchHotel("31/12/2025");
//          });

//  When('adult per room',async function () {
//            await hotelbooking.SearchHotel("2 - Two");
//          });

// When('child per room',async function () {
//            await hotelbooking.SearchHotel("0 - None");
//          });

// Then('click search btn',async function () {
//            await hotelbooking.SearchHotel();
//          });         