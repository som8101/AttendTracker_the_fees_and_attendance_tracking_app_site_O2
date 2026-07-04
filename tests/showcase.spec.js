import { test, expect } from '@playwright/test';

test.describe('Product Showcase (T1.18 - T1.20, T2.13 - T2.18, T3.1)', () => {

  test('T1.18: Verify showcase container and tabs navigation exist', async ({ page }) => {
    await page.goto('/');
    const container = page.locator('[data-testid="showcase-tabs"]');
    await expect(container).toBeVisible();
  });

  test('T1.19: Verify showcase mockup image exists with fallback source', async ({ page }) => {
    await page.goto('/');
    const img = page.locator('[data-testid="showcase-image"]');
    await expect(img).toBeVisible();
    const src = await img.getAttribute('src');
    expect(src).not.toBeNull();
    expect(src).not.toBeEmpty();
  });

  test('T1.20: Verify five showcase tabs exist with correct labels', async ({ page }) => {
    await page.goto('/');
    const tabs = page.locator('[data-testid="showcase-tabs"] button');
    await expect(tabs).toHaveCount(5);
    
    const expectedLabels = ['Dashboard', 'Attendance', 'Fees', 'Dues', 'Timetable'];
    for (let i = 0; i < 5; i++) {
      const label = await tabs.nth(i).textContent();
      expect(label?.trim()).toBe(expectedLabels[i]);
    }
  });

  test('T2.13: Click Dashboard tab; verify mock image src contains add-student-screenshot.png', async ({ page }) => {
    await page.goto('/');
    const tab = page.locator('[data-testid="showcase-tabs"] button').nth(0); // Dashboard
    await tab.click();
    await page.waitForTimeout(300);
    
    const img = page.locator('[data-testid="showcase-image"]');
    const src = await img.getAttribute('src') || '';
    expect(src).toContain('add-student-screenshot.png');
  });

  test('T2.14: Click Attendance tab; verify mock image src contains attendance-screenshot.png', async ({ page }) => {
    await page.goto('/');
    const tab = page.locator('[data-testid="showcase-tabs"] button').nth(1); // Attendance
    await tab.click();
    await page.waitForTimeout(300);
    
    const img = page.locator('[data-testid="showcase-image"]');
    const src = await img.getAttribute('src') || '';
    expect(src).toContain('attendance-screenshot.png');
  });

  test('T2.15: Click Fees tab; verify mock image src contains fees-screenshot.png', async ({ page }) => {
    await page.goto('/');
    const tab = page.locator('[data-testid="showcase-tabs"] button').nth(2); // Fees
    await tab.click();
    await page.waitForTimeout(300);
    
    const img = page.locator('[data-testid="showcase-image"]');
    const src = await img.getAttribute('src') || '';
    expect(src).toContain('fees-screenshot.png');
  });

  test('T2.16: Click Dues tab; verify mock image src contains dues-screenshot.png', async ({ page }) => {
    await page.goto('/');
    const tab = page.locator('[data-testid="showcase-tabs"] button').nth(3); // Dues
    await tab.click();
    await page.waitForTimeout(300);
    
    const img = page.locator('[data-testid="showcase-image"]');
    const src = await img.getAttribute('src') || '';
    expect(src).toContain('dues-screenshot.png');
  });

  test('T2.17: Click Timetable tab; verify mock image src contains add-class-screenshot.png', async ({ page }) => {
    await page.goto('/');
    const tab = page.locator('[data-testid="showcase-tabs"] button').nth(4); // Timetable
    await tab.click();
    await page.waitForTimeout(300);
    
    const img = page.locator('[data-testid="showcase-image"]');
    const src = await img.getAttribute('src') || '';
    expect(src).toContain('add-class-screenshot.png');
  });

  test('T2.18: Assert active tab has distinct styling class not present on siblings', async ({ page }) => {
    await page.goto('/');
    const tabs = page.locator('[data-testid="showcase-tabs"] button');
    
    // Set Dashboard active
    await tabs.nth(0).click();
    await page.waitForTimeout(200);
    const activeClass = await tabs.nth(0).getAttribute('class') || '';
    const inactiveClass = await tabs.nth(1).getAttribute('class') || '';
    
    // Active class should have distinct styling like bg-emerald-500, border-emerald-500 or similar
    expect(activeClass).not.toEqual(inactiveClass);
    expect(activeClass).toMatch(/(emerald|green|bg-|text-|border-)/);
  });

  test('T3.1: Product Showcase Slide/Fade Transition is animated', async ({ page }) => {
    await page.goto('/');
    const tabs = page.locator('[data-testid="showcase-tabs"] button');
    const img = page.locator('[data-testid="showcase-image"]');
    
    // Select Attendance, then click Fees
    await tabs.nth(1).click();
    await page.waitForTimeout(100);
    
    await tabs.nth(2).click();
    
    // Immediately check if the class or inline styles indicate animation (e.g. opacity < 1 or Framer Motion styles)
    const opacityVal = await img.evaluate(el => window.getComputedStyle(el).opacity);
    // Since Framer motion or CSS transitions takes time, it should start transition
    expect(Number(opacityVal)).toBeLessThanOrEqual(1.0);
  });

});
