import { expect, test } from '@playwright/test';

test('the animated review works inside an opaque sandbox frame', async ({ page, baseURL }) => {
  await page.goto('/pet');
  await page.setContent(`<iframe sandbox="allow-scripts" src="${baseURL}/pet/preview?showcase=green&stage=3" style="width:640px;height:640px;border:0"></iframe>`);
  const frame = page.frameLocator('iframe');
  await expect(frame.getByTestId('pet-display')).toHaveAttribute('data-status', 'ready');
  await frame.getByRole('button', { name: 'Say hello to Clover', exact: true }).click();
  await expect(frame.locator('canvas')).toHaveAttribute('data-motion', 'react');
});

test('idle and touch change rendered pixels, not only animation status', async ({ page }) => {
  await page.goto('/pet/preview?showcase=green&stage=3');
  const canvas = page.locator('canvas[data-ready=true]');
  await expect(canvas).toBeVisible();
  const first = await canvas.screenshot();
  await expect(async () => {
    const next = await canvas.screenshot();
    expect(first.equals(next)).toBe(false);
  }).toPass({ timeout: 8000 });
  await page.getByRole('button', { name: 'Say hello to Clover', exact: true }).click();
  await expect(canvas).toHaveAttribute('data-motion', 'react');
  const hello = await canvas.screenshot();
  expect(first.equals(hello)).toBe(false);
});

test('a completed task grows the pet once and survives reload without replay', async ({ page }) => {
  await page.goto('/pet/preview');
  await expect(page.locator('canvas[data-ready=true]')).toBeVisible();
  await page.getByRole('button', { name: 'Complete demo task: Read a few pages', exact: true }).click();
  await expect(page.locator('.pet-chapter-label')).toHaveText('Stage 2 of 4');
  await expect(page.locator('.pet-xp-label strong')).toContainText('350');
  await page.locator('.pet-habitat').scrollIntoViewIfNeeded();
  await expect(page.locator('canvas[data-motion=evolve]')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Complete demo task: Read a few pages', exact: true })).toBeDisabled();
  await page.reload();
  await expect(page.locator('canvas[data-ready=true]')).toBeVisible();
  await expect(page.locator('.pet-chapter-label')).toHaveText('Stage 2 of 4');
  await expect(page.locator('canvas')).toHaveAttribute('data-motion', 'idle');
  await expect(page.locator('.pet-announcement')).toBeEmpty();
});

test('hello works with keyboard and a theme switch keeps name and growth', async ({ page }) => {
  await page.goto('/pet/preview');
  await expect(page.locator('canvas[data-ready=true]')).toBeVisible();
  const hello = page.getByRole('button', { name: 'Say hello to Clover', exact: true });
  await hello.focus(); await page.keyboard.press('Enter');
  await expect(page.locator('canvas')).toHaveAttribute('data-motion', 'react');
  await page.getByRole('button', { name: 'Rename Clover', exact: true }).click();
  await page.getByLabel('Companion name').fill('Bean');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await page.getByRole('button', { name: 'Lavender', exact: true }).click();
  await expect(page.locator('.pet-app')).toHaveAttribute('data-pet-theme', 'lavender');
  await expect(page.getByRole('heading', { name: 'Bean', exact: true })).toBeVisible();
  await expect(page.locator('.pet-xp-label strong')).toContainText('300');
  await expect(page.locator('.pet-chapter-label')).toHaveText('Stage 1 of 4');
  await expect(page.locator('canvas[data-ready=true]')).toBeVisible();
});

test('reduced motion remains interactive and does not replay old celebrations', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/pet/preview');
  await expect(page.getByTestId('pet-display')).toHaveAttribute('data-status', 'static');
  await expect(page.locator('canvas')).toHaveCount(0);
  await page.getByRole('button', { name: 'Say hello to Clover' }).click();
  await expect(page.locator('.pet-scene-status')).toContainText('happy to see you');
  await page.getByRole('button', { name: 'Complete demo task: Read a few pages', exact: true }).click();
  await expect(page.locator('.pet-announcement')).toContainText('Stage 2 of 4');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.locator('.pet-habitat').scrollIntoViewIfNeeded();
  await expect(page.locator('canvas[data-ready=true]')).toBeVisible();
  await expect(page.locator('canvas')).toHaveAttribute('data-motion', 'idle');
});

test('asset errors and unavailable WebGL retain the portrait and name', async ({ page }) => {
  await page.route('**/pets/*.glb', route => route.abort());
  await page.goto('/pet');
  await expect(page.getByTestId('pet-display')).toHaveAttribute('data-status', 'error');
  await expect(page.locator('.pet-fallback')).toBeVisible();
  expect(await page.locator('.pet-fallback').evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await expect(page.getByRole('heading', { name: 'Clover', exact: true })).toBeVisible();
  await page.unroute('**/pets/*.glb');
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, ...args: Parameters<typeof original>) {
      if (String(args[0]).includes('webgl')) return null;
      return original.apply(this, args);
    } as typeof original;
  });
  await page.reload();
  await expect(page.getByTestId('pet-display')).toHaveAttribute('data-status', 'error');
  await expect(page.locator('.pet-fallback')).toBeVisible();
});

test('all themes and stages work; narrow layouts keep text at least 12px', async ({ page }) => {
  test.setTimeout(180_000);
  await page.goto('/pet/preview');
  await expect(page.locator('canvas[data-ready=true]')).toBeVisible();
  for (const theme of ['Forest', 'Lavender', 'Peach', 'Black & white']) {
    await page.getByRole('button', { name: theme, exact: true }).click();
    for (const stage of [1, 2, 3, 4]) {
      await page.getByRole('button', { name: `Preview stage ${stage}`, exact: true }).click();
      await expect(page.locator('.pet-chapter-label')).toHaveText(`Stage ${stage} of 4`);
      await expect(page.locator('canvas[data-ready=true]')).toBeAttached();
    }
  }
  await page.getByRole('button', { name: 'Dark mode', exact: true }).click();
  await expect(page.locator('.pet-app')).toHaveAttribute('data-pet-mode', 'dark');
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const result = await page.locator('.pet-app').evaluate(root => {
      const small: string[] = [];
      for (const element of root.querySelectorAll<HTMLElement>('*')) {
        const style = getComputedStyle(element);
        if (element.getClientRects().length && [...element.childNodes].some(node => node.nodeType === Node.TEXT_NODE && node.textContent?.trim()) && parseFloat(style.fontSize) < 12) small.push(element.textContent ?? '');
      }
      return { overflow: document.documentElement.scrollWidth > innerWidth, small };
    });
    expect(result, `layout at ${width}px`).toEqual({ overflow: false, small: [] });
  }
});
