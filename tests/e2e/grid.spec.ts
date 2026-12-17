import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('grid：间距、偏移、顺序、响应式与自定义标签', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);

  const basic = page.locator('#basic');
  await expect(basic.locator('.u-grid-col')).toHaveCount(4);

  const features = page.locator('#features');
  await expect(features.locator('.u-grid')).toHaveCount(8);
  const vertical = features
    .locator('.demo-item')
    .filter({ hasText: '垂直间距' })
    .locator('.u-grid');
  await expect(vertical).toHaveAttribute('style', /row-gap: calc\(16 \* var\(--uilo-unit\)\)/);
  const order = features.locator('.demo-item').filter({ hasText: '列顺序' }).locator('.u-grid-col');
  await expect(order.nth(0)).toHaveAttribute('style', /--uilo-col-order: 3/);
  await expect(order.nth(1)).toHaveAttribute('style', /--uilo-col-order: 1/);
  await expect(order.nth(2)).toHaveAttribute('style', /--uilo-col-order: 2/);
  await expect(features.locator('article.u-grid-col')).toHaveCount(1);
  await expect(features.locator('section.u-grid-col')).toHaveCount(1);
  await captureStep(page, testInfo, '01-features');
  expect(errors).toEqual([]);
});
