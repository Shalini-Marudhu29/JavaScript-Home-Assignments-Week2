import test from "@playwright/test";

test('Create Lead in LeafTaps', async ({ page }) => {
  await page.goto('https://leaftaps.com/opentaps/control/main');
  await page.getByRole('textbox', { name: 'username' }).fill('Demosalesmanager');
  await page.getByRole('textbox', { name: 'password' }).fill('crmsfa');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'CRM/SFA' }).click();
  await page.getByRole('link', { name: 'Leads' }).click();

  await page.getByRole('link', { name: 'Create Lead' }).click();
  await page.locator('#createLeadForm_companyName').fill('TUY');
  await page.locator('#createLeadForm_firstName').fill('Shalini');
  await page.locator('#createLeadForm_lastName').fill('Mariam');
  await page.getByRole('button', { name: 'Create Lead' }).nth(1).click();

  //Edit Lead
  await page.getByRole('link', { name: 'Edit', exact: true }).first().click();

  //Change Company Name
  await page.locator('#updateLeadForm_companyName').fill('EQ');

  //Update the changes

  await page.locator('input[name="submitButton"][value="Update"]').click();

});