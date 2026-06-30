import { test, expect } from '@playwright/test';

test('EPAM Services - Verify Client Work page', async ({ page }) => {
  await page.goto('https://www.epam.com/');
  await page.getByRole('link', { name: 'Services', exact: true }).first().click({ force: true });
  await page.getByRole('link', { name: 'Explore Our Client Work', exact: true }).click();
  await expect(page.getByText('Client Work', { exact: true })).toBeVisible();
});
