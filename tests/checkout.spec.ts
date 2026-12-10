import { test, expect } from '../src/fixtures/test-fixtures';
import { products } from '../src/test-data/products';
import { buildCustomer } from '../src/test-data/checkout';
import { sum } from '../src/utils/helpers';

test.describe('Checkout', () => {
  const selected = [products.backpack, products.fleeceJacket];

  test.beforeEach(async ({ loggedInPage, cartPage }) => {
    await loggedInPage.addToCart(...selected);
    await loggedInPage.header.openCart();
    await cartPage.expectOnPage();
  });

  test('cart contains the selected items @smoke', async ({ cartPage }) => {
    expect(await cartPage.getItemNames()).toEqual(selected);
  });

  test('completes an order end to end @smoke', async ({
    cartPage,
    checkoutInfoPage,
    checkoutOverviewPage,
    checkoutCompletePage,
  }) => {
    await cartPage.checkout();
    await checkoutInfoPage.fillInfo(buildCustomer());
    await checkoutInfoPage.continue();
    await checkoutOverviewPage.expectOnPage();

    await test.step('verify order totals', async () => {
      const itemTotal = sum(await checkoutOverviewPage.getItemPrices());
      expect(await checkoutOverviewPage.getSubtotal()).toBe(itemTotal);

      const tax = await checkoutOverviewPage.getTax();
      expect(await checkoutOverviewPage.getTotal()).toBe(sum([itemTotal, tax]));
    });

    await checkoutOverviewPage.finish();
    await checkoutCompletePage.expectOnPage();
    await expect(checkoutCompletePage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('requires a postal code @regression', async ({ cartPage, checkoutInfoPage }) => {
    await cartPage.checkout();
    await checkoutInfoPage.fillInfo(buildCustomer({ postalCode: '' }));
    await checkoutInfoPage.continue();

    await expect(checkoutInfoPage.errorMessage).toHaveText('Error: Postal Code is required');
  });

  test('removing an item from the cart @regression', async ({ cartPage }) => {
    await cartPage.remove(products.backpack);

    expect(await cartPage.getItemNames()).toEqual([products.fleeceJacket]);
    await expect(cartPage.header.cartBadge).toHaveText('1');
  });
});
