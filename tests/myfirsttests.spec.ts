import { test, expect } from '@playwright/test';

test('Open Google and verify title', async ({ page }) => {
  
  // Step 1: Navigate to Google
  await page.goto('https://www.google.com');

  // Step 2: Verify title contains "Google"
  await expect(page).toHaveTitle(/Google/);

});