
import { test, expect } from '@playwright/test';

test('Create Individual', async ({ page }) => {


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

    // Wait for OTP
    await page.waitForTimeout(20000);

  // Click Navigation Menu
    await page.getByTitle('App Launcher').click();

    await page.getByRole('button', { name: 'View All' }).click();

    await page.getByPlaceholder('Search apps or items...').last().fill('Individuals');

    // Click Individuals (14th match)
    await page.getByText('Individuals', { exact: true }).click();


    // Click New
    await page.getByRole('button', { name: 'New' }).click();

    // Enter Last Name
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Mariam');

    //Click Save
    await page.getByRole('button', { name: 'Save', exact: true }).click();

    // Verify the creation of Individual
    const individualName = await page.getByRole('heading', { name: 'Mariam' }).textContent();

    expect(individualName?.replace('Individual', '').trim()).toBe('Mariam');

});
