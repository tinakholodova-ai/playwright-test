const { test, expect, chromium, firefox } = require('@playwright/test');

// Список браузеров
const browsers = ['chromium', 'firefox'];

for (const browserName of browsers) {
  test(`${browserName} - проверка заголовка`, async ({ playwright }) => {
    const browser = await playwright[browserName].launch();
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://playwright.dev/');
    await expect(page).toHaveTitle(
      'Fast and reliable end-to-end testing for modern web apps | Playwright'
    );
    await browser.close();
  });
}
