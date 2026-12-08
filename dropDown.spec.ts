import { test, expect } from "@playwright/test";

test('Drop Down', async ({ page }) => {

  await page.goto('https://leaftaps.com/opentaps/control/main');
  await page.getByRole('textbox', { name: 'Username' }).fill('democsr');
  await page.getByRole('textbox', { name: 'Password' }).fill('crmsfa');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'CRM/SFA' }).click();
  await page.locator("//a[text()='Create Lead']").click();
  await page.locator('#createLeadForm_dataSourceId').selectOption({label:"Tradeshow"});
  
  let allOptions = page.locator('#createLeadForm_dataSourceId')

  let optionCount = await allOptions.count();

  console.log("Total Options in Drop Down: " + optionCount);

  for (let i = 0; i < optionCount; i++) {
    let optionText = await allOptions.nth(i).innerText();
    console.log(optionText);
  }
});