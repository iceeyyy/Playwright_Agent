import { test, expect } from '@playwright/test';

test('EPAM Services - Verify Client Work page', async ({ page }) => {
  await page.goto('https://www.epam.com/');

  const servicesMenu = page.getByRole('link', { name: 'Services', exact: true }).first();
  await expect(servicesMenu).toBeVisible();
  await servicesMenu.hover();

  const clientWorkLink = page.getByRole('link', { name: 'Explore Our Client Work', exact: true });
  await expect(clientWorkLink).toBeVisible();
  await clientWorkLink.click();

  await expect(page.getByText('Client Work', { exact: true })).toBeVisible();
});
