import { expect, test } from '@playwright/test';

test.describe('Forgesoft website', () => {
  test('renders the home page and key conversion paths', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/Forgesoft/);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Start a conversation' }).first()).toHaveAttribute(
      'href',
      '/contact.html',
    );
    await expect(page.getByRole('link', { name: 'goyal.busi@gmail.com' }).first()).toHaveAttribute(
      'href',
      'mailto:goyal.busi@gmail.com',
    );
    await expect(page.getByText('Kota, Rajasthan').last()).toBeVisible();
  });

  test('keeps the header fixed and adds the glass scroll state', async ({ page }) => {
    await page.goto('/');

    const header = page.locator('.site-header');
    await expect(header).toBeVisible();
    await expect.poll(async () => header.evaluate((element) => getComputedStyle(element).position)).toBe('fixed');
    await page.evaluate(() => window.scrollTo({ top: 900, behavior: 'instant' }));
    await expect(header).toHaveClass(/site-header--scrolled/);
    await expect.poll(async () => header.evaluate((element) => getComputedStyle(element).backdropFilter)).toContain('blur');
  });

  test('supports manual and automatic project carousel movement', async ({ page }) => {
    await page.goto('/');

    const projectTitle = page.locator('.project-feature__copy h3');
    await expect(projectTitle).toHaveText('QuizForge');

    await page.getByRole('button', { name: 'Next project' }).click();
    await expect(projectTitle).toHaveText('TypingForge');

    await page.reload();
    await expect(projectTitle).toHaveText('TypingForge', { timeout: 8_500 });
  });

  test('opens the mobile navigation and exposes the contact page', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const menu = page.getByRole('button', { name: 'Open navigation menu' });
    await menu.click();
    await expect(page.getByRole('navigation', { name: 'Primary navigation' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Contact', exact: true })).toBeVisible();

    await page.getByRole('link', { name: 'Contact', exact: true }).click();
    await expect(page).toHaveURL(/\/contact\.html$/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('harder than it should');
  });

  test('renders the contact form and direct email route', async ({ page }) => {
    await page.goto('/contact.html');

    await expect(page).toHaveTitle(/Contact Forgesoft/);
    await expect(page.getByRole('textbox', { name: 'Your name' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Email address' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'What are you thinking about?' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'goyal.busi@gmail.com' }).first()).toHaveAttribute(
      'href',
      'mailto:goyal.busi@gmail.com',
    );
  });
});
