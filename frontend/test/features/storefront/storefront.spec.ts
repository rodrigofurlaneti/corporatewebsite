import { expect, test } from '@playwright/test';

test('navigation, contact destinations and responsive layout', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.getByTestId('hero-title')).toBeVisible();
  for (const [id, hash] of [
    ['nav-about', 'sobre'], ['nav-services', 'servicos'],
    ['nav-technologies', 'tecnologias'], ['nav-contact', 'contacto'],
    ['hero-contact', 'contacto'], ['hero-services', 'servicos'],
  ]) {
    await page.getByTestId(id).click();
    await expect(page).toHaveURL(new RegExp(`#${hash}$`));
    await expect(page.locator(`#${hash}`)).toBeInViewport();
  }
  await expect(page.getByTestId('contact-email')).toHaveAttribute('href', 'mailto:contato@furlaneti.com.br');
  await expect(page.getByTestId('contact-github')).toHaveAttribute('href', 'https://github.com/rodrigofurlaneti');
  expect(await page.locator('a, button').evaluateAll((elements) => elements.every((element) => element.hasAttribute('data-testid')))).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(errors).toEqual([]);
});

test('manual theme overrides the OS and persists across reloads', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  const darkBackground = await page.locator('body').evaluate((el) => getComputedStyle(el).backgroundColor);
  await page.getByTestId('theme-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(page.getByTestId('theme-toggle')).toHaveAttribute('aria-pressed', 'true');
  const lightBackground = await page.locator('body').evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(lightBackground).not.toBe(darkBackground);
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(page.locator('body')).toHaveCSS('background-color', lightBackground);
  await page.getByTestId('theme-toggle').click();
  await expect(page.locator('body')).toHaveCSS('background-color', darkBackground);
});

test('keyboard skip link and reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByTestId('skip-content')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
  await page.getByTestId('theme-toggle').focus();
  await expect(page.locator('.action-icon')).toHaveCSS('transform', 'none');
  await expect(page.locator('.action-icon')).toHaveCSS('transition-duration', '0s');
  await page.keyboard.press('Space');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});
