import { test, expect } from '../src/fixtures/test-fixtures';
import { users } from '../src/test-data/users';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('standard user can log in @smoke', async ({ loginPage, inventoryPage }) => {
    await loginPage.loginAs(users.standard);

    await inventoryPage.expectOnPage();
    await expect(inventoryPage.title).toHaveText('Products');
  });

  test('locked out user sees an error @regression', async ({ loginPage }) => {
    await loginPage.loginAs(users.lockedOut);

    await loginPage.expectError('Sorry, this user has been locked out.');
  });

  test('invalid credentials show an error @regression', async ({ loginPage }) => {
    await loginPage.loginAs(users.invalid);

    await loginPage.expectError('Username and password do not match');
  });

  const missingFieldCases = [
    { name: 'username', username: '', password: 'secret_sauce', error: 'Username is required' },
    { name: 'password', username: 'standard_user', password: '', error: 'Password is required' },
  ];

  for (const { name, username, password, error } of missingFieldCases) {
    test(`missing ${name} shows validation error @regression`, async ({ loginPage }) => {
      await loginPage.login(username, password);

      await loginPage.expectError(error);
    });
  }

  test('user can log out @smoke', async ({ loggedInPage, loginPage }) => {
    await loggedInPage.header.logout();

    await expect(loginPage.loginButton).toBeVisible();
  });
});
