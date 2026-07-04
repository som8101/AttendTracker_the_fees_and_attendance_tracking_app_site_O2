import { test, expect } from '@playwright/test';

test.describe('Lead Gen Booking Form & Modal (T1.21 - T1.24, T2.19 - T2.22, T3.5)', () => {

  test('T1.21: Verify booking form is present', async ({ page }) => {
    await page.goto('/');
    const form = page.locator('[data-testid="booking-form"]');
    await expect(form).toBeVisible();
  });

  test('T1.22: Verify name input is present with placeholder', async ({ page }) => {
    await page.goto('/');
    const input = page.locator('input[name="name"], [data-testid="booking-name"]');
    await expect(input).toBeVisible();
    const placeholder = await input.getAttribute('placeholder');
    expect(placeholder).not.toBeNull();
    expect(placeholder).not.toBeEmpty();
  });

  test('T1.23: Verify phone input is present', async ({ page }) => {
    await page.goto('/');
    const input = page.locator('input[name="phone"], [data-testid="booking-phone"]');
    await expect(input).toBeVisible();
  });

  test('T1.24: Verify institute name input is present', async ({ page }) => {
    await page.goto('/');
    const input = page.locator('input[name="instituteName"], [data-testid="booking-institute"]');
    await expect(input).toBeVisible();
  });

  test('T2.19: Click submit on booking form with empty inputs; assert validation error', async ({ page }) => {
    await page.goto('/');
    const form = page.locator('[data-testid="booking-form"]');
    const submitBtn = form.locator('button[type="submit"]');
    await submitBtn.click();
    
    // Check for native HTML validation error (HTML5 validation message) or custom validation message
    const nameInput = page.locator('input[name="name"], [data-testid="booking-name"]');
    const isValid = await nameInput.evaluate(el => el.checkValidity());
    expect(isValid).toBe(false);
  });

  test('T2.20: Invalid phone format displays error or blocks input', async ({ page }) => {
    await page.goto('/');
    const nameInput = page.locator('input[name="name"], [data-testid="booking-name"]');
    const phoneInput = page.locator('input[name="phone"], [data-testid="booking-phone"]');
    const instInput = page.locator('input[name="instituteName"], [data-testid="booking-institute"]');
    const form = page.locator('[data-testid="booking-form"]');
    const submitBtn = form.locator('button[type="submit"]');
    
    await nameInput.fill('John Doe');
    await phoneInput.fill('abcde12345'); // letters inside phone number
    await instInput.fill('Test Academy');
    
    await submitBtn.click();
    
    // It should either block input (e.g. pattern validation) or display an error message
    const isValid = await phoneInput.evaluate(el => el.checkValidity());
    const errorMsg = page.locator('[data-testid="phone-error"]');
    const isErrorVisible = await errorMsg.isVisible();
    
    expect(isValid === false || isErrorVisible === true).toBe(true);
  });

  test('T2.21: Submit valid form, close success modal; verify modal collapses/closes', async ({ page }) => {
    await page.goto('/');
    const nameInput = page.locator('input[name="name"], [data-testid="booking-name"]');
    const phoneInput = page.locator('input[name="phone"], [data-testid="booking-phone"]');
    const instInput = page.locator('input[name="instituteName"], [data-testid="booking-institute"]');
    const form = page.locator('[data-testid="booking-form"]');
    const submitBtn = form.locator('button[type="submit"]');
    
    await nameInput.fill('John Doe');
    await phoneInput.fill('9876543210');
    await instInput.fill('Test Academy');
    
    await submitBtn.click();
    
    // Modal should become visible
    const modal = page.locator('[data-testid="success-modal"]');
    await expect(modal).toBeVisible();
    
    // Click close
    const closeBtn = modal.locator('[data-testid="close-modal-btn"]');
    await closeBtn.click();
    
    // Modal should close
    await expect(modal).not.toBeVisible();
  });

  test('T2.22: Verify valid form submission does not perform full-page reload', async ({ page }) => {
    await page.goto('/');
    
    const nameInput = page.locator('input[name="name"], [data-testid="booking-name"]');
    const phoneInput = page.locator('input[name="phone"], [data-testid="booking-phone"]');
    const instInput = page.locator('input[name="instituteName"], [data-testid="booking-institute"]');
    const form = page.locator('[data-testid="booking-form"]');
    const submitBtn = form.locator('button[type="submit"]');
    
    await nameInput.fill('John Doe');
    await phoneInput.fill('9876543210');
    await instInput.fill('Test Academy');
    
    // Attach load listener or record page reload count
    await page.evaluate(() => {
      window.__testReloadFlag = true;
    });
    
    await submitBtn.click();
    
    // Check if reload flag is still present (meaning no full-page reload occurred)
    const hasReloaded = await page.evaluate(() => window.__testReloadFlag === undefined);
    expect(hasReloaded).toBe(false);
  });

  test('T3.5: Verify success modal enters with an animation (scale/fade)', async ({ page }) => {
    await page.goto('/');
    const nameInput = page.locator('input[name="name"], [data-testid="booking-name"]');
    const phoneInput = page.locator('input[name="phone"], [data-testid="booking-phone"]');
    const instInput = page.locator('input[name="instituteName"], [data-testid="booking-institute"]');
    const form = page.locator('[data-testid="booking-form"]');
    const submitBtn = form.locator('button[type="submit"]');
    
    await nameInput.fill('John Doe');
    await phoneInput.fill('9876543210');
    await instInput.fill('Test Academy');
    
    await submitBtn.click();
    
    const modal = page.locator('[data-testid="success-modal"]');
    await expect(modal).toBeVisible();
    
    // Verify scale/fade transition classes exist on modal wrapper
    const className = await modal.getAttribute('class') || '';
    expect(className).toMatch(/(scale-|opacity-|duration-|transition|motion-)/);
  });

});
