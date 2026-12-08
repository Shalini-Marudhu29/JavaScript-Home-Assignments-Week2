import { test, expect } from '@playwright/test';

test('Create Individual', async ({ page }) => {


await page.goto('https://orgfarm-9bc6d4f374-dev-ed.develop.my.salesforce.com');

    // Enter Username
    await page.getByRole('textbox', { name: 'Username' })
        .fill('shalinikathiravan29.3dc136cd22cf@agentforce.com');

    // Click Login
    await page.getByRole('button', { name: 'Log In' }).click();


    // Enter Password
    await page.getByRole('textbox', { name: 'Password' })
        .fill('ShaliniM@22');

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

    await page.getByRole('searchbox', { name: 'Search this list...' }).fill('Maharaj');
    await page.getByRole('searchbox', { name: 'Search this list...' }).click();

    await page.getByRole('searchbox', { name: 'Search this list...' }).press('Enter');
    await page.getByRole('button', { name: 'Show Actions' }).click();
    await page.getByRole('menuitem', { name: 'Edit' }).click();
    await page.getByRole('option', { name: 'Mr.' }).click();
    await page.getByRole('textbox', { name: 'First Name' }).fill('Varma');
    await page.getByRole('button', { name: 'Save', exact: true }).click();

})