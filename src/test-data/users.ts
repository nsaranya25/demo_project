export interface User {
  username: string;
  password: string;
}

const password = process.env.USER_PASSWORD ?? 'secret_sauce';

export const users = {
  standard: { username: process.env.STANDARD_USER ?? 'standard_user', password },
  lockedOut: { username: process.env.LOCKED_OUT_USER ?? 'locked_out_user', password },
  invalid: { username: 'not_a_user', password: 'wrong_password' },
} satisfies Record<string, User>;
