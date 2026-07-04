import { test, expect } from '@playwright/test';

test.describe('Hero & CTAs Section (T1.1 - T1.5, T2.1 - T2.5, T4.2)', () => {

  test('T1.1: Verify main H1 title contains AttendTracker', async ({ page }) => {
    await page.goto('/');
    const h1 = page.locator('h1');
    await expect(h1).toContainText('AttendTracker');
    await expect(h1).toBeVisible();
  });

  test('T1.2: Verify subheadline describing coaching management', async ({ page }) => {
    await page.goto('/');
    const subheadline = page.locator('[data-testid="hero-subheadline"]');
    await expect(subheadline).toBeVisible();
    await expect(subheadline).not.toBeEmpty();
  });

  test('T1.3: Verify benefit checklist contains at least 3 items', async ({ page }) => {
    await page.goto('/');
    const items = page.locator('[data-testid="hero-checklist"] li');
    const count = await items.count();
    expect(count).toBeGreaterThanOrEqual(3);
  });

  test('T1.4: Verify primary CTA button Book Free Demo is visible', async ({ page }) => {
    await page.goto('/');
    const btn = page.locator('[data-testid="hero-demo-cta"]');
    await expect(btn).toBeVisible();
    await expect(btn).toContainText('Book Free Demo');
  });

  test('T1.5: Verify secondary CTA button WhatsApp Now is visible', async ({ page }) => {
    await page.goto('/');
    const btn = page.locator('[data-testid="hero-whatsapp-cta"]');
    await expect(btn).toBeVisible();
    await expect(btn).toContainText('WhatsApp');
  });

  test('T2.1: Verify WhatsApp link URL and pre-filled message', async ({ page }) => {
    await page.goto('/');
    const btn = page.locator('[data-testid="hero-whatsapp-cta"]');
    const href = await btn.getAttribute('href');
    expect(href).not.toBeNull();
    expect(href).toMatch(/^https:\/\/wa\.me\/918101020522/);
    expect(href).toContain(encodeURIComponent('AttendTracker'));
  });

  test('T2.2: Clicking Book Free Demo scrolls to booking form', async ({ page }) => {
    await page.goto('/');
    const target = page.locator('#booking-form');
    await expect(target).toBeAttached();
    
    const initialScroll = await page.evaluate(() => window.scrollY);
    
    await page.locator('[data-testid="hero-demo-cta"]').click();
    await page.waitForTimeout(1000);
    
    const newScroll = await page.evaluate(() => window.scrollY);
    expect(newScroll).toBeGreaterThan(initialScroll);
  });

  test('T2.3: Clicking logo link keeps on home page or scrolls to top', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.scrollTo(0, 500));
    
    const logo = page.locator('[data-testid="logo-link"]');
    await logo.click();
    await page.waitForTimeout(500);
    
    const scrollY = await page.evaluate(() => window.scrollY);
    expect(scrollY).toBeLessThan(100);
  });

  test('T2.4: Verify benefit checklist items contain SVG icons', async ({ page }) => {
    await page.goto('/');
    const checklist = page.locator('[data-testid="hero-checklist"]');
    const svgs = checklist.locator('svg');
    const count = await svgs.count();
    expect(count).toBeGreaterThanOrEqual(3);
  });

  test('T2.5: Verify header navigation links scroll to respective sections', async ({ page }) => {
    await page.goto('/');
    const navLinks = page.locator('header nav a[href^="#"]');
    const count = await navLinks.count();
    expect(count).toBeGreaterThan(0);
    
    for (let i = 0; i < count; i++) {
      const link = navLinks.nth(i);
      const href = await link.getAttribute('href');
      if (href && href.startsWith('#') && href.length > 1) {
        const target = page.locator(href);
        await expect(target).toBeAttached();
        await link.click();
        await page.waitForTimeout(500);
        const isVisible = await target.evaluate((el) => {
          const rect = el.getBoundingClientRect();
          return rect.top >= 0 && rect.top <= window.innerHeight;
        });
        expect(isVisible).toBe(true);
      }
    }
  });

  test('T4.2: Mobile navigation drawer behavior (Viewport < 768px)', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    
    const hamburger = page.locator('[data-testid="mobile-menu-btn"]');
    await expect(hamburger).toBeVisible();
    
    await hamburger.click();
    
    const drawer = page.locator('[data-testid="mobile-drawer"]');
    await expect(drawer).toBeVisible();
    
    const drawerLink = drawer.locator('a').first();
    await expect(drawerLink).toBeVisible();
  });

});
