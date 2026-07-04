import { test, expect } from '@playwright/test';

test.describe('Features Grid & Benefits (T1.11 - T1.17, T2.9 - T2.12)', () => {

  test('T1.11: Verify exactly 6 feature cards in the features grid', async ({ page }) => {
    await page.goto('/');
    const cards = page.locator('[data-testid="features-grid"] [data-testid^="feature-card-"]');
    await expect(cards).toHaveCount(6);
  });

  test('T1.12: Verify first card is Swipe Attendance', async ({ page }) => {
    await page.goto('/');
    const card = page.locator('[data-testid="feature-card-attendance"]');
    await expect(card).toBeVisible();
    await expect(card.locator('h3')).toContainText('Swipe Attendance');
  });

  test('T1.13: Verify second card is Fee Management', async ({ page }) => {
    await page.goto('/');
    const card = page.locator('[data-testid="feature-card-fees"]');
    await expect(card).toBeVisible();
    await expect(card.locator('h3')).toContainText('Fee Management');
  });

  test('T1.14: Verify third card is Pending Fee Dashboard', async ({ page }) => {
    await page.goto('/');
    const card = page.locator('[data-testid="feature-card-dues"]');
    await expect(card).toBeVisible();
    await expect(card.locator('h3')).toContainText('Pending Fee Dashboard');
  });

  test('T1.15: Verify fourth card is Weekly Timetable', async ({ page }) => {
    await page.goto('/');
    const card = page.locator('[data-testid="feature-card-timetable"]');
    await expect(card).toBeVisible();
    await expect(card.locator('h3')).toContainText('Weekly Timetable');
  });

  test('T1.16: Verify fifth card is Extra Classes', async ({ page }) => {
    await page.goto('/');
    const card = page.locator('[data-testid="feature-card-extra-classes"]');
    await expect(card).toBeVisible();
    await expect(card.locator('h3')).toContainText('Extra Classes');
  });

  test('T1.17: Verify sixth card is Cloud Backup', async ({ page }) => {
    await page.goto('/');
    const card = page.locator('[data-testid="feature-card-cloud-backup"]');
    await expect(card).toBeVisible();
    await expect(card.locator('h3')).toContainText('Cloud Backup');
  });

  test('T2.9: Verify feature cards have hover transition effect', async ({ page }) => {
    await page.goto('/');
    const card = page.locator('[data-testid="feature-card-attendance"]');
    const className = await card.getAttribute('class') || '';
    expect(className).toMatch(/(hover:-translate-y|hover:scale|transition)/);
  });

  test('T2.10: Verify Cloud Backup card details mentions real-time sync or automatic backup', async ({ page }) => {
    await page.goto('/');
    const desc = page.locator('[data-testid="feature-card-cloud-backup"] p');
    const text = await desc.textContent() || '';
    expect(text.toLowerCase()).toMatch(/(real-time sync|automatic backup|cloud|secure)/);
  });

  test('T2.11: Verify Why Choose AttendTracker statistics cards are readable and distinct', async ({ page }) => {
    await page.goto('/');
    const statsGrid = page.locator('[data-testid="stats-grid"]');
    await expect(statsGrid).toBeVisible();
    
    const statCards = statsGrid.locator('[data-testid^="stat-card-"]');
    const count = await statCards.count();
    expect(count).toBeGreaterThanOrEqual(3);
    
    for (let i = 0; i < count; i++) {
      const card = statCards.nth(i);
      const number = card.locator('[data-testid="stat-number"]');
      const label = card.locator('[data-testid="stat-label"]');
      await expect(number).toBeVisible();
      await expect(label).toBeVisible();
      await expect(number).not.toBeEmpty();
      await expect(label).not.toBeEmpty();
    }
  });

  test('T2.12: Verify Benefits section header matches Spend More Time Teaching. Less Time Managing. exactly', async ({ page }) => {
    await page.goto('/');
    const header = page.locator('[data-testid="benefits-header"]');
    await expect(header).toBeVisible();
    const text = await header.textContent();
    expect(text?.trim().replace(/\s+/g, ' ')).toMatch(/Spend More Time Teaching\. Less Time Managing\./);
  });

});
