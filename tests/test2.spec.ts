import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  await page.getByRole('textbox', { name: 'Enter Name' }).click();
  await page.getByRole('textbox', { name: 'Enter Name' }).fill('chinna babu');
  await page.getByRole('textbox', { name: 'Enter EMail' }).click();
  await page.getByRole('textbox', { name: 'Enter EMail' }).fill('chinna@gmail.com');
  await page.getByRole('textbox', { name: 'Enter Phone' }).click();
  await page.getByRole('textbox', { name: 'Enter Phone' }).fill('1234567890');
  await page.getByRole('textbox', { name: 'Address:' }).click();
  await page.getByRole('textbox', { name: 'Address:' }).fill('bangalore');
  await page.getByRole('radio', { name: 'Male', exact: true }).check();
  await page.getByRole('checkbox', { name: 'Monday' }).check();
  await page.getByRole('checkbox', { name: 'Tuesday' }).check();
  await page.getByLabel('Country:').selectOption('india');
  await page.locator('#datepicker').click();
  await page.getByRole('link', { name: '20' }).click();
  await page.locator('#txtDate').click();
  await page.getByRole('link', { name: '21' }).click();
  await page.getByRole('cell').filter({ hasText: /^$/ }).first().click();
  await page.locator('tr:nth-child(2) > td:nth-child(4) > input').check();
  await page.locator('td:nth-child(4) > input').first().check();

  const timestamp = Date.now();
  await page.screenshot({path: 'screenshot/testautomation-${timestamp}.png',
    fullPage: true
    });
});