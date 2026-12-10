import { expect, type Locator, type Page } from '@playwright/test';

/**
 * Common behaviour shared by every page object.
 * Concrete pages define their own `path` and locators.
 */
export abstract class BasePage {
  protected abstract readonly path: string;

  constructor(protected readonly page: Page) {}

  async goto(): Promise<void> {
    await this.page.goto(this.path);
  }

  async expectOnPage(): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(`${escapeRegExp(this.path)}$`));
  }

  get url(): string {
    return this.page.url();
  }

  protected async clickAndWaitForUrl(locator: Locator, urlPart: string | RegExp): Promise<void> {
    await locator.click();
    await this.page.waitForURL(typeof urlPart === 'string' ? `**${urlPart}` : urlPart);
  }
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
