import { randomString } from '../utils/helpers';

export interface CustomerInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

/** Builds a valid customer; override any field per test. */
export function buildCustomer(overrides: Partial<CustomerInfo> = {}): CustomerInfo {
  return {
    firstName: `First${randomString(5)}`,
    lastName: `Last${randomString(5)}`,
    postalCode: String(10000 + Math.floor(Math.random() * 89999)),
    ...overrides,
  };
}
