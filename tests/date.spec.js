import {test, expect} from "@playwright/test"

test("date login",async({page})=>{
await page.goto("https://air-datepicker.com/")
//await page.locator("//div[@class='air-datepicker -inline-']//child::nav//child::div[1]").click()
})