import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

test('Appplication submitted',async function({page})
{
  await page.goto("https://www.facebook.com")

})

/*
1) Fully parallel = true and workers 1
2) Fully parallel = false and worker 1
3) Fully parallel = true and workers > 1
Test case inside the files will also be executed in the parallel mode
4) Fully parallel = false and workers >1
Tets files will start execution in the parallel mode whereas teh test case inside the file
will run in the sequential order

*/