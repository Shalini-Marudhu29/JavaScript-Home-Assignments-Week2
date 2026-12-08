import {chromium, test} from '@playwright/test'
test('Launch browser', async() =>{
   let browser = await chromium.launch({headless:false, channel:'chrome'})
   let context = await browser.newContext()
   let page = await context.newPage()
   await page.goto('https://www.amazon.in/')
   await page.waitForTimeout(5000)
})