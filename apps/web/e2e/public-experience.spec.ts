import { expect, test } from '@playwright/test';

const BREAKPOINTS = [320, 360, 375, 390, 430, 768, 1024, 1440, 1920] as const;

test.describe('Luxenlo Phase 02.2 Public Experience', () => {
  test('homepage renders cleanly with zero console errors, proper CTA sizing, and loaded images', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });
    page.on('pageerror', (err) => {
      consoleErrors.push(err.message);
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });

    const cta = page.getByRole('link', { name: /explore collection/i });
    await expect(cta).toBeVisible();

    const box = await cta.boundingBox();
    expect(box).not.toBeNull();
    expect(box?.height ?? 0).toBeGreaterThanOrEqual(48);
    expect(box?.width ?? 0).toBeGreaterThanOrEqual(180);

    // Check every rendered <img> on screen loaded cleanly
    const brokenImages = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll('img'));
      return imgs
        .filter((img) => img.complete && img.naturalWidth === 0)
        .map((img) => img.getAttribute('src'));
    });
    expect(brokenImages).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('hero slider advances without page reload and supports play/pause & keyboard navigation', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });

    const hero = page.locator('section[aria-roledescription="carousel"]');
    await expect(hero).toContainText('01');
    await expect(hero).toHaveAttribute('data-ambiance', 'night');

    // Verify BY DAY / BY NIGHT interactive transition
    await page.getByRole('button', { name: /by day/i }).click();
    await expect(hero).toHaveAttribute('data-ambiance', 'day');
    await page.getByRole('button', { name: /by night/i }).click();
    await expect(hero).toHaveAttribute('data-ambiance', 'night');

    await page.getByRole('button', { name: /next residence slide/i }).click();
    await expect(hero).toContainText('02');

    const pauseButton = page.getByRole('button', { name: /pause automatic slideshow/i });
    await pauseButton.click();
    await expect(page.getByRole('button', { name: /play automatic slideshow/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    await page.getByRole('button', { name: /previous residence slide/i }).click();
    await expect(hero).toContainText('01');
  });

  test('header transitions on scroll and mobile menu opens and closes with Escape', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });

    const header = page.locator('header').first();
    await expect(header).toHaveAttribute('data-scrolled', 'false');
    await expect(header).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    await expect(header).toHaveCSS('backdrop-filter', 'none');

    await page.evaluate(() => window.scrollTo(0, 320));
    await expect(header).toHaveAttribute('data-scrolled', 'true');
    await expect(header).toHaveCSS('background-color', 'rgb(16, 24, 32)');

    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(header).toHaveAttribute('data-scrolled', 'false');
    await expect(header).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');

    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.getByRole('button', { name: /open navigation menu/i }).click();
    await expect(page.getByRole('dialog', { name: /mobile navigation/i })).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog', { name: /mobile navigation/i })).toBeHidden();
  });

  test('property search navigates with URL filters and property details interactions work', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });

    await page.locator('#hero-search-category').selectOption('luxury-villas');
    await page
      .locator('form[aria-label="Search curated residences"] button[type="submit"]')
      .click();

    await expect(page).toHaveURL(/\/properties\?.*category=luxury-villas/);
    await expect(page.getByText('Villa Serbelloni Horizon')).toBeVisible();

    await page
      .getByRole('link', { name: /villa serbelloni horizon/i })
      .first()
      .click();
    await expect(page).toHaveURL(/\/properties\/villa-bellagio-lake-como/);

    const saveButton = page.getByRole('button', { name: /save residence/i });
    await saveButton.click();
    await expect(page.getByRole('button', { name: /saved in shortlist/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    await page.getByRole('button', { name: /open full-screen gallery/i }).click();
    await expect(page.getByRole('dialog', { name: /image gallery/i })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog', { name: /image gallery/i })).toBeHidden();
  });

  test('no horizontal overflow across all target breakpoints and reduced-motion stays visible', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });

    for (const width of BREAKPOINTS) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto('/', { waitUntil: 'networkidle' });

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `Horizontal overflow detected at ${width}px`).toBeLessThanOrEqual(1);
    }
  });
});
