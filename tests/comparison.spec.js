import { test, expect } from '@playwright/test';

test.describe('Pain Points Comparison Table (T1.6 - T1.10, T2.6 - T2.8, T4.5)', () => {

  test('T1.6: Verify section title Register vs. AttendTracker', async ({ page }) => {
    await page.goto('/');
    const title = page.locator('[data-testid="comparison-title"]');
    await expect(title).toBeVisible();
    await expect(title).toContainText('Register vs. AttendTracker');
  });

  test('T1.7: Verify table columns for Traditional Register vs AttendTracker', async ({ page }) => {
    await page.goto('/');
    const legacyCol = page.locator('[data-testid="comparison-col-legacy"]');
    const modernCol = page.locator('[data-testid="comparison-col-modern"]');
    await expect(legacyCol).toBeVisible();
    await expect(modernCol).toBeVisible();
    await expect(legacyCol).toContainText('Register');
    await expect(modernCol).toContainText('AttendTracker');
  });

  test('T1.8: Verify pain point row 1 - attendance comparison', async ({ page }) => {
    await page.goto('/');
    const row = page.locator('[data-testid="comparison-row-attendance"]');
    await expect(row).toBeVisible();
    await expect(row).toContainText('attendance');
  });

  test('T1.9: Verify pain point row 2 - fee tracking comparison', async ({ page }) => {
    await page.goto('/');
    const row = page.locator('[data-testid="comparison-row-fees"]');
    await expect(row).toBeVisible();
    await expect(row).toContainText('fee');
  });

  test('T1.10: Verify pain point row 3 - timetable comparison', async ({ page }) => {
    await page.goto('/');
    const row = page.locator('[data-testid="comparison-row-timetable"]');
    await expect(row).toBeVisible();
    await expect(row).toContainText('timetable');
  });

  test('T2.6: Verify AttendTracker column uses emerald classes and legacy column uses muted/red colors', async ({ page }) => {
    await page.goto('/');
    const modernCol = page.locator('[data-testid="comparison-col-modern"]');
    const legacyCol = page.locator('[data-testid="comparison-col-legacy"]');
    
    const modernClass = await modernCol.getAttribute('class');
    const legacyClass = await legacyCol.getAttribute('class');
    
    expect(modernClass).toMatch(/(emerald|green)/);
    expect(legacyClass).toMatch(/(red|zinc|gray|slate|muted)/);
  });

  test('T2.7: Verify comparison table layout stacks on viewport width 375px', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto('/');
    
    const modernCol = page.locator('[data-testid="comparison-col-modern"]');
    const legacyCol = page.locator('[data-testid="comparison-col-legacy"]');
    
    const modernBox = await modernCol.boundingBox();
    const legacyBox = await legacyCol.boundingBox();
    
    expect(modernBox).not.toBeNull();
    expect(legacyBox).not.toBeNull();
    
    // In stacked mobile view, they should be vertically separated (one above the other)
    // and they should have approximately the same x position.
    expect(Math.abs(modernBox.x - legacyBox.x)).toBeLessThan(50);
    expect(modernBox.y).not.toEqual(legacyBox.y);
  });

  test('T2.8: Hover over comparison row applies custom hover styling', async ({ page }) => {
    await page.goto('/');
    const row = page.locator('[data-testid="comparison-row-attendance"]');
    
    const initialClass = await row.getAttribute('class') || '';
    await row.hover();
    await page.waitForTimeout(200);
    const hoverClass = await row.getAttribute('class') || '';
    
    // Check if hover styles are present in the class list
    expect(hoverClass).toContain('hover:');
  });

  test('T4.5: Verify no horizontal overflow and presence of theme emerald gradient', async ({ page }) => {
    await page.goto('/');
    
    // Check for horizontal overflow
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const innerWidth = await page.evaluate(() => window.innerWidth);
    expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
    
    // Check for emerald gradient class (e.g. from-[#10B981] to-[#059669] or similar hex/tailwind colors)
    const body = page.locator('body');
    const bodyClass = await body.evaluate(el => el.innerHTML + ' ' + el.className);
    
    // We search the HTML or body classes for the color configurations
    expect(bodyClass).toMatch(/(#10B981|#059669|emerald-500|emerald-600)/);
  });

});
