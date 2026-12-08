import test, { chromium } from '@playwright/test'

test('PlaywrightLocators', async()=>{
    let browser = await chromium.launch({headless:false, channel:'msedge'})
           let context = await browser.newContext()
           let bankPage = await context.newPage()
           await bankPage.goto('https://parabank.parasoft.com/parabank/index.htm')
           
           await bankPage.getByRole('link', {name:'Forgot login info?'}).click()

           await bankPage.getByAltText('ParaBank').click()


           await bankPage.getByText('Locations', {exact: true}  ).first().click()

           // Handle cookie popup
           await bankPage.getByRole('button', { name: 'Reject All' }).click();

           // Search icon
           await bankPage.getByRole('button').nth(1).click();
           await bankPage.getByRole('textbox').click();
           
           // Enter text in search box
           await bankPage.getByRole('textbox').fill('Chennai');
})