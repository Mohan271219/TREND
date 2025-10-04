Feature: Automating the Hotel booking in Adactin

Scenario: Login page verification

Given navigate to Adactin hotel app
When enter username and password
Then click login btn

Scenario: Search hotel page
When select location 
And select hotels
And select room type 
And number of rooms 
And check in date 
And check out date 
And adult per room 
And child per room 
Then click search btn











 
