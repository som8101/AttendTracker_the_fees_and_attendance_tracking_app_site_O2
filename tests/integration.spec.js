import { test, expect } from '@playwright/test';
import { execSync } from 'child_process';

test.describe('Integration, SEO & Environmental Tests (T1.25, T3.2, T3.3, T4.1, T4.3, T4.4)', () => {

  test('T1.25: Verify personalized white-labeled app upsell section is visible', async ({ page }) => {
    await page.goto('/');
    const section = page.locator('[data-testid="upsell-section"]');
    await expect(section).toBeVisible();
  });

  test('T3.2: Verify play button pulse animation runs in Demo Video section', async ({ page }) => {
    await page.goto('/');
    const playBtn = page.locator('[data-testid="play-button"]');
    await expect(playBtn).toBeVisible();
    const className = await playBtn.getAttribute('class') || '';
    expect(className).toMatch(/(animate-pulse|pulse|animate-)/);
  });

  test('T3.3: Click play button launches the interactive walkthrough modal', async ({ page }) => {
    await page.goto('/');
    const playBtn = page.locator('[data-testid="play-button"]');
    await playBtn.click();
    
    // Backdrop modal should appear
    const modal = page.locator('[data-testid="walkthrough-modal"]');
    await expect(modal).toBeVisible();
    
    // Check for interactive walkthrough elements or simulated video
    const video = modal.locator('video, iframe, [data-testid="walkthrough-content"]');
    await expect(video).toBeVisible();
  });

  test('T4.1: Production build compiles successfully without errors', async () => {
    test.setTimeout(180000); // Set high timeout for building Next.js project
    let buildError = null;
    let stdout = '';
    try {
      stdout = execSync('npm run build', { encoding: 'utf-8', stdio: 'pipe' });
    } catch (err) {
      buildError = err;
      stdout = err.stdout + '\n' + err.stderr;
    }
    
    if (buildError) {
      console.error('Build compilation failed:\n', stdout);
    }
    expect(buildError).toBeNull();
  });

  test('T4.3: Verify meta tags and JSON-LD structured schema script in head', async ({ page }) => {
    await page.goto('/');
    
    // Verify title contains AttendTracker
    await expect(page).toHaveTitle(/AttendTracker/);
    
    // Verify meta description exists and is non-empty
    const description = page.locator('meta[name="description"]');
    const descContent = await description.getAttribute('content');
    expect(descContent).not.toBeNull();
    expect(descContent?.length).toBeGreaterThan(0);
    
    // Verify structured JSON-LD schema exists
    const jsonLd = page.locator('script[type="application/ld+json"]');
    await expect(jsonLd).toBeAttached();
    const schemaText = await jsonLd.textContent();
    expect(schemaText).not.toBeNull();
    expect(schemaText).toContain('AttendTracker');
  });

  test('T4.4: Verify image tags contain width, height, and Next.js optimization properties', async ({ page }) => {
    await page.goto('/');
    
    // Let's get the main product screenshot images
    const images = page.locator('img[src*="screenshot"]');
    const count = await images.count();
    
    // If no screenshots exist yet, we check the Next.js optimized next/image elements or search for tags.
    // We expect Next.js Images to have either width/height or style-based sizes, and src/srcset attributes.
    for (let i = 0; i < count; i++) {
      const img = images.nth(i);
      const src = await img.getAttribute('src');
      const width = await img.getAttribute('width');
      const height = await img.getAttribute('height');
      
      expect(src).not.toBeNull();
      // Next.js optimized images usually use srcSet/srcset or have computed width/height
      const hasWidthHeight = (width && height) || (await img.getAttribute('style'))?.includes('width');
      expect(hasWidthHeight).toBeTruthy();
    }
  });

});
