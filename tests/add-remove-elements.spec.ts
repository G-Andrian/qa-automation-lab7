import { test, expect } from '@playwright/test';

test.describe('Варіант 1: Додавання та видалення елементів (/add_remove_elements/)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/add_remove_elements/');
  });

  test('послідовне додавання 5 елементів і видалення 2 із перевіркою кількості після кожного кроку', async ({
    page,
  }) => {
    const addButton = page.getByRole('button', { name: 'Add Element' });
    const deleteButtons = page
      .locator('#elements')
      .getByRole('button', { name: 'Delete' });

    await expect(deleteButtons).toHaveCount(0);

    for (let expectedCount = 1; expectedCount <= 5; expectedCount++) {
      await addButton.click();
      await expect(deleteButtons).toHaveCount(expectedCount);
    }

    await deleteButtons.first().click();
    await expect(deleteButtons).toHaveCount(4);

    await deleteButtons.first().click();
    await expect(deleteButtons).toHaveCount(3);
  });

  test('видалення першого та останнього елементів із 5 створених і перевірка видимості залишку', async ({
    page,
  }) => {
    const addButton = page.getByRole('button', { name: 'Add Element' });
    const deleteButtons = page
      .locator('#elements')
      .getByRole('button', { name: 'Delete' });

    for (let i = 0; i < 5; i++) {
      await addButton.click();
    }
    await expect(deleteButtons).toHaveCount(5);

    await deleteButtons.first().click();
    await expect(deleteButtons).toHaveCount(4);

    await deleteButtons.last().click();
    await expect(deleteButtons).toHaveCount(3);

    for (let i = 0; i < 3; i++) {
      await expect(deleteButtons.nth(i)).toBeVisible();
    }
  });
});