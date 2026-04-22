import { getEnv } from '../utils/env';

/** Credentials and invalid inputs derived from environment (with public demo defaults). */
export function getStandardUser() {
  const e = getEnv();
  return { username: e.standardUsername, password: e.standardPassword };
}

export function getLockedOutUser() {
  const e = getEnv();
  return { username: e.lockedOutUsername, password: e.standardPassword };
}

export function getInvalidPassword() {
  return getEnv().invalidPassword;
}
