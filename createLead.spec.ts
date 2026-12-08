
import { test, expect } from '@playwright/test';

test('Create Lead', async ({ page }) => {

    

    await page.goto('https://orgfarm-323f1cacb1-dev-ed.develop.my.salesforce.com');

    // Enter Username
    await page.getByRole('textbox', { name: 'Username' })
        .fill('shalinimarudhavanan29.ff750a06da0b@agentforce.com');

    // Click Login
    await page.getByRole('button', { name: 'Log In' }).click();


    // Enter Password
    await page.getByRole('textbox', { name: 'Password' })
        .fill('ShaliniM20');

    // Click Login
    await page.getByRole('button', { name: 'Log In' }).click();


    // Manually enter OTP and click Verify in browser
    await page.waitForTimeout(20000);

    // Click Navigation Menu
    await page.getByTitle('App Launcher').click();

    await page.getByRole('button', { name: 'View All' }).click();

    await page.getByPlaceholder('Search apps or items...').last().fill('Leads');

    // Click Leads
    await page.getByRole('link', { name: 'Leads' }).click();

    await page.waitForTimeout(5000);

    // Click New
    await page.getByRole('button', { name: 'New' }).click();

    // Select Salutation
    await page.getByRole('combobox', { name: 'Salutation' }).click();
    await page.getByText('Ms.', { exact: true }).click();

    // Enter Last Name
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Black');

    // Enter Company Name
    await page.getByRole('textbox', { name: 'Company' }).fill('TUY');

    // Click Save
    await page.getByRole('button', { name: 'Save', exact: true }).click();

    // Verify the creation of Lead
    const leadName = await page.getByRole('heading', { name: 'Ms. Black' }).textContent();

    expect(leadName?.replace(/\s+/g, ' ').trim()).toBe('Ms. Black');

});
