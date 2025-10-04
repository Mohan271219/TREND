import{test} from "@playwright/test";
import { LoginPage } from "../pages/loginpage";
import { SearchHotel } from "../pages/searchhotel";
import { SelectHotel } from "../pages/selecthotel";
import { Booking } from "../pages/booking";
 import { Logout } from "../pages/logout"

test("adactin hotel",async({page})=>{
    const login= new LoginPage(page);
    const searchhotel = new SearchHotel(page);
    const selecthotel = new SelectHotel(page);
    const booking = new Booking(page);
     const logout = new Logout(page); 


await login.navigate();
await login.login("Adminmohan27","Mohan@123");

await searchhotel.SearchHotel(
        "Melbourne",
        "Hotel Cornice",
        "Super Deluxe",
        "3 - Three",
        "27/12/2025",
        "31/12/2025",
        "3 - Three",
        "0 - None"
    );

  await selecthotel.SelectHotel();

  await booking.select(
    "Mohan",                        
    "R",                            
    "Chennai",                      
    "4111111111111111",             
    "VISA",                         
    "12",                           
    "2027",                         
    "123"                           
  );
await logout.logout();

});

