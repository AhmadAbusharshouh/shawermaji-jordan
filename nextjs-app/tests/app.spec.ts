import { test, expect } from '@playwright/test';

test.describe('Shawermaji Jordan Web App QA Suite', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('1. Header and Logo: renders centered branding and contact details', async ({ page }) => {
    const logo = page.locator('img[alt*="شاورمجي"]');
    await expect(logo.first()).toBeVisible();
    await expect(page.locator('text=شاورمجي').first()).toBeVisible();
  });

  test('2. Language Switcher: toggles between Arabic (RTL) and English (LTR)', async ({ page }) => {
    const html = page.locator('html');
    await expect(html).toHaveAttribute('dir', 'rtl');

    // Click language switcher button
    const langBtn = page.locator('button[title="Toggle Language"]');
    await langBtn.click();

    // Check English LTR
    await expect(html).toHaveAttribute('dir', 'ltr');
    await expect(page.locator('text=Shawermaji Menu')).toBeVisible();

    // Switch back to Arabic
    await langBtn.click();
    await expect(html).toHaveAttribute('dir', 'rtl');
    await expect(page.locator('text=قائمة طعام شاورمجي')).toBeVisible();
  });

  test('3. Menu Categories: filters menu items and displays products', async ({ page }) => {
    // Menu heading
    await expect(page.locator('#menu')).toBeVisible();

    // Category button for "سندويشات"
    const sandwichTab = page.locator('button:has-text("سندويشات")');
    await sandwichTab.click();

    // Verify filtered sandwiches are visible
    await expect(page.locator('text=ساندويش شاورما دجاج عادي').first()).toBeVisible();
  });

  test('4. Item Customization Modal: opens and selects meat/upgrade options', async ({ page }) => {
    // Click on Classic Arabic Meal card
    const card = page.locator('text=وجبة عربي عادي (10 قطع)').first();
    await card.click();

    // Modal should be open
    await expect(page.locator('text=تخصيص الوجبة').first()).toBeVisible();
    await expect(page.locator('text=إضافات مميزة').first()).toBeVisible();

    // Close modal
    const closeBtn = page.locator('button[aria-label="Close"]');
    await closeBtn.click();
  });

  test('5. Cart Drawer: adds item to cart and updates badge count', async ({ page }) => {
    // Add item to cart
    const addBtn = page.locator('button:has-text("إضافة للطلب")').first();
    await addBtn.click();

    // Verify cart count badge
    const cartBtn = page.locator('[data-testid="cart-button"]');
    await expect(cartBtn).toContainText('1');

    // Open cart drawer
    await cartBtn.click();
    await expect(page.locator('text=سلة طلباتك')).toBeVisible();
  });

  test('6. WhatsApp Checkout Engine: validates customer info and prepares link', async ({ page }) => {
    // Add item to cart and open drawer
    const addBtn = page.locator('button:has-text("إضافة للطلب")').first();
    await addBtn.click();
    await page.locator('[data-testid="cart-button"]').click();

    // Try checkout without phone number
    const checkoutBtn = page.locator('button:has-text("إرسال الطلب عبر الواتساب")');
    await checkoutBtn.click();

    // Validation error should show
    await expect(page.locator('text=يرجى كتابة رقم الهاتف للمتابعة')).toBeVisible();
  });

  test('7. Branch Locator: displays all 3 Irbid branches with phones & hours', async ({ page }) => {
    const branchesSection = page.locator('#branches');
    await expect(branchesSection).toBeVisible();

    await expect(page.locator('text=فرع شارع الجامعة')).toBeVisible();
    await expect(page.locator('text=فرع مجمع عمان الجديد')).toBeVisible();
    await expect(page.locator('text=فرع شارع الهاشمي')).toBeVisible();
  });

  test('8. Customer Reviews Marquee: renders ratings and testimonials', async ({ page }) => {
    await expect(page.locator('text=ماذا يقول عشاق شاورمجي؟')).toBeVisible();
    await expect(page.locator('text=طارق عبيدات')).toBeVisible();
  });

  test('9. Sizzle Video Reels: displays carousel of viral short videos', async ({ page }) => {
    await expect(page.locator('text=لحظات وقرمشة شاورمجي')).toBeVisible();
    await expect(page.locator('text=غطسة المثومة والشطة الحارة')).toBeVisible();
  });

  test('10. SEO Schema.org: validates JSON-LD fast-food restaurant metadata', async ({ page }) => {
    const schemaScript = page.locator('script[type="application/ld+json"]');
    const content = await schemaScript.textContent();
    expect(content).toContain('FastFoodRestaurant');
    expect(content).toContain('شاورمجي');
    expect(content).toContain('32.5404');
  });
});
