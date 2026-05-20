const { test } = require('@playwright/test');

test('open site', async ({ page }) => {
    await page.goto('https://www.demoblaze.com');
});