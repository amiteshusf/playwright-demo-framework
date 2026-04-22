/**
 * Central env access for tests and config. Values match SauceDemo public demo accounts.
 * Override via .env (see .env.example); do not commit real secrets.
 */
export function getEnv() {
  return {
    baseURL: process.env.BASE_URL ?? 'https://www.saucedemo.com',
    standardUsername: process.env.STANDARD_USERNAME ?? 'standard_user',
    standardPassword: process.env.STANDARD_PASSWORD ?? 'secret_sauce',
    lockedOutUsername: process.env.LOCKED_OUT_USERNAME ?? 'locked_out_user',
    invalidPassword: process.env.INVALID_PASSWORD ?? 'wrong_password',
  };
}
