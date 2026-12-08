import test, { chromium, webkit } from '@playwright/test'

test('Redbus Launching in Edge Browser', async () => {
      let browser = await chromium.launch({headless:false, channel:'msedge'})
       let context = await browser.newContext()
       let redBusPage = await context.newPage()
       await redBusPage.goto('https://www.redbus.in/')
       await redBusPage.waitForTimeout(8000)
       let redBusTitle = await redBusPage.title()
       console.log("Title of the page is : "+redBusTitle)
       let redBusurl = await redBusPage.url()
       console.log("URL of the page is : "+redBusurl)
})

test('Flipkart launching in WebKit Browser', async({page})=>{
      let browser = await webkit.launch({headless:false})
       let context = await browser.newContext()
       let flipKartPage = await context.newPage()
       await flipKartPage.goto('https://www.flipkart.com/')
       await flipKartPage.waitForTimeout(8000)
       let flipKartTitle = await flipKartPage.title()
       console.log("Title of the page is : "+flipKartTitle)
       let flipKarturl = await flipKartPage.url()
       console.log("URL of the page is : "+flipKarturl)
})