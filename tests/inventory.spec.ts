import { test, expect } from '../src/fixtures/test-fixtures';
import { products } from '../src/test-data/products';

test.describe('Inventory', () => {
  test('shows all products @smoke', async ({ loggedInPage }) => {
    await expect(loggedInPage.items).toHaveCount(6);
  });

  test('sorts products by name Z to A @regression', async ({ loggedInPage }) => {
    await loggedInPage.sortBy('za');

    const names = await loggedInPage.getItemNames();
    expect(names).toEqual([...names].sort().reverse());
  });

  test('sorts products by price low to high @regression', async ({ loggedInPage }) => {
    await loggedInPage.sortBy('lohi');

    const prices = await loggedInPage.getItemPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('adding and removing items updates the cart badge @smoke', async ({ loggedInPage }) => {
    await loggedInPage.addToCart(products.backpack, products.bikeLight);
    await expect(loggedInPage.header.cartBadge).toHaveText('2');

    await loggedInPage.removeFromCart(products.backpack);
    await expect(loggedInPage.header.cartBadge).toHaveText('1');

    await loggedInPage.removeFromCart(products.bikeLight);
    await expect(loggedInPage.header.cartBadge).toBeHidden();
  });
});
