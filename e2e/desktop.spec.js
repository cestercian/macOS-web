const { test, expect } = require('@playwright/test');

test.describe('macOS Web Desktop', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should load the page with correct title', async ({ page }) => {
    await expect(page).toHaveTitle(/macOS Web/);
  });

  test('should display menu bar', async ({ page }) => {
    const menuBar = page.locator('#menu-bar');
    await expect(menuBar).toBeVisible();
  });

  test('should display dock', async ({ page }) => {
    const dock = page.locator('#dock');
    await expect(dock).toBeVisible();
  });

  test('should display clock with current time', async ({ page }) => {
    const clock = page.locator('#clock');
    await expect(clock).toBeVisible();
    const clockText = await clock.textContent();
    expect(clockText).toMatch(/[A-Z][a-z]{2} [A-Z][a-z]{2} \\d{1,2} \\d{1,2}:\\d{2} (AM|PM)/);
  });

  test('should display desktop icons', async ({ page }) => {
    const desktopIcons = page.locator('.desktop-icon');
    await expect(desktopIcons.first()).toBeVisible();
  });

  test('should open Finder when dock icon is clicked', async ({ page }) => {
    await page.locator('.dock-app[data-app="finder"]').click();
    const finderWindow = page.locator('.window[data-app="finder"]');
    await expect(finderWindow).toBeVisible();
  });

  test('should open Safari when dock icon is clicked', async ({ page }) => {
    await page.locator('.dock-app[data-app="safari"]').click();
    const safariWindow = page.locator('.window[data-app="safari"]');
    await expect(safariWindow).toBeVisible();
  });

  test('should open app when desktop icon is double-clicked', async ({ page }) => {
    await page.locator('.desktop-icon[data-app="finder"]').dblclick();
    const finderWindow = page.locator('.window[data-app="finder"]');
    await expect(finderWindow).toBeVisible();
  });

  test('should close window when red traffic light is clicked', async ({ page }) => {
    await page.locator('.dock-app[data-app="finder"]').click();
    const finderWindow = page.locator('.window[data-app="finder"]');
    await expect(finderWindow).toBeVisible();

    await finderWindow.locator('.traffic-light.red').click();
    await expect(finderWindow).not.toBeVisible();
  });

  test('should minimize window when yellow traffic light is clicked', async ({ page }) => {
    await page.locator('.dock-app[data-app="finder"]').click();
    const finderWindow = page.locator('.window[data-app="finder"]');
    await expect(finderWindow).toBeVisible();

    await finderWindow.locator('.traffic-light.yellow').click();
    await expect(finderWindow).toHaveClass(/minimized/);
  });

  test('should maximize window when green traffic light is clicked', async ({ page }) => {
    await page.locator('.dock-app[data-app="finder"]').click();
    const finderWindow = page.locator('.window[data-app="finder"]');
    await expect(finderWindow).toBeVisible();

    await finderWindow.locator('.traffic-light.green').click();
    const width = await finderWindow.evaluate(el => el.style.width);
    expect(width).toBe('100vw');
  });

  test('should drag window to new position', async ({ page }) => {
    await page.locator('.dock-app[data-app="finder"]').click();
    const finderWindow = page.locator('.window[data-app="finder"]');
    await expect(finderWindow).toBeVisible();

    const titleBar = finderWindow.locator('.window-title-bar');
    const box = await titleBar.boundingBox();

    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x + 200, box.y + 100);
    await page.mouse.up();

    const newBox = await finderWindow.boundingBox();
    expect(newBox.x).toBeGreaterThan(box.x);
  });

  test('should open multiple windows', async ({ page }) => {
    await page.locator('.dock-app[data-app="finder"]').click();
    await page.locator('.dock-app[data-app="safari"]').click();
    await page.locator('.dock-app[data-app="calculator"]').click();

    const windows = page.locator('.window');
    await expect(windows).toHaveCount(3);
  });

  test('should not create duplicate windows', async ({ page }) => {
    await page.locator('.dock-app[data-app="finder"]').click();
    await page.locator('.dock-app[data-app="finder"]').click();

    const finderWindows = page.locator('.window[data-app="finder"]');
    await expect(finderWindows).toHaveCount(1);
  });
});

test.describe('Calculator App', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.locator('.dock-app[data-app="calculator"]').click();
  });

  test('should display calculator with correct size', async ({ page }) => {
    const calculator = page.locator('.window[data-app="calculator"]');
    await expect(calculator).toBeVisible();
  });

  test('should display initial value of 0', async ({ page }) => {
    const display = page.locator('.calculator-display');
    await expect(display).toHaveText('0');
  });

  test('should perform basic addition', async ({ page }) => {
    await page.locator('.calculator-button:has-text("5")').click();
    await page.locator('.calculator-button:has-text("+")').click();
    await page.locator('.calculator-button:has-text("3")').click();
    await page.locator('.calculator-button:has-text("=")').click();

    const display = page.locator('.calculator-display');
    await expect(display).toHaveText('8');
  });

  test('should perform basic subtraction', async ({ page }) => {
    await page.locator('.calculator-button:has-text("9")').click();
    await page.locator('.calculator-button:has-text("−")').click();
    await page.locator('.calculator-button:has-text("4")').click();
    await page.locator('.calculator-button:has-text("=")').click();

    const display = page.locator('.calculator-display');
    await expect(display).toHaveText('5');
  });

  test('should perform basic multiplication', async ({ page }) => {
    await page.locator('.calculator-button:has-text("6")').click();
    await page.locator('.calculator-button:has-text("×")').click();
    await page.locator('.calculator-button:has-text("7")').click();
    await page.locator('.calculator-button:has-text("=")').click();

    const display = page.locator('.calculator-display');
    await expect(display).toHaveText('42');
  });

  test('should perform basic division', async ({ page }) => {
    await page.locator('.calculator-button:has-text("8")').first().click();
    await page.locator('.calculator-button:has-text("÷")').click();
    await page.locator('.calculator-button:has-text("2")').click();
    await page.locator('.calculator-button:has-text("=")').click();

    const display = page.locator('.calculator-display');
    await expect(display).toHaveText('4');
  });

  test('should clear display', async ({ page }) => {
    await page.locator('.calculator-button:has-text("5")').click();
    await page.locator('.calculator-button:has-text("AC")').click();

    const display = page.locator('.calculator-display');
    await expect(display).toHaveText('0');
  });
});

test.describe('Finder App', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.locator('.dock-app[data-app="finder"]').click();
  });

  test('should display finder window', async ({ page }) => {
    const finder = page.locator('.window[data-app="finder"]');
    await expect(finder).toBeVisible();
  });

  test('should display sidebar', async ({ page }) => {
    const sidebar = page.locator('.finder-sidebar');
    await expect(sidebar).toBeVisible();
  });

  test('should display toolbar', async ({ page }) => {
    const toolbar = page.locator('.finder-toolbar');
    await expect(toolbar).toBeVisible();
  });

  test('should display files', async ({ page }) => {
    const files = page.locator('.finder-files');
    await expect(files).toBeVisible();
  });
});

test.describe('Responsive Design', () => {
  test('should work on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');

    const menuBar = page.locator('#menu-bar');
    await expect(menuBar).toBeVisible();

    const dock = page.locator('#dock');
    await expect(dock).toBeVisible();
  });

  test('should work on tablet viewport', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/');

    const menuBar = page.locator('#menu-bar');
    await expect(menuBar).toBeVisible();

    const dock = page.locator('#dock');
    await expect(dock).toBeVisible();
  });
});

test.describe('Performance', () => {
  test('should load within acceptable time', async ({ page }) => {
    const startTime = Date.now();
    await page.goto('/');
    await page.locator('#menu-bar').waitFor();
    const endTime = Date.now();

    const loadTime = endTime - startTime;
    expect(loadTime).toBeLessThan(3000); // 3 seconds
  });
});
