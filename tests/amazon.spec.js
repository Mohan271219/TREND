import{test} from "@playwright/test"

import { AmazonLoginPage } from "../Amazonpages/amazonlogin"
import { DashBoard } from "../Amazonpages/amazondashboard";
test("amazon login",async ({page})=>{
    const login =new AmazonLoginPage(page);
    const dash = new DashBoard(page);

    await login.goto();
    await dash.search()
  
})

