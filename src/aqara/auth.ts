import { callApi } from './client.js';

export interface AuthCodeResult {
  authCode?: string;
}

export interface TokenResult {
  openId: string;
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

// Step 1: ask Aqara to deliver an auth code to the end user (email or SMS).
// accountType: 0 = China phone, 1 = email, 2 = other-country phone.
export function requestAuthCode(account: string, accountType: 0 | 1 | 2 = 1) {
  return callApi<AuthCodeResult>({
    intent: 'config.auth.getAuthCode',
    data: {
      account,
      accountType,
      accessTokenValidity: '1h',
    },
  });
}

// Step 2: exchange the auth code (entered by the user) for an access token.
export function exchangeAuthCode(authCode: string, account?: string, accountType: 0 | 1 | 2 = 1) {
  return callApi<TokenResult>({
    intent: 'config.auth.getToken',
    data: { authCode, account, accountType },
  });
}

// Refresh before expiresIn elapses (default 30 days).
export function refreshAccessToken(refreshToken: string) {
  return callApi<TokenResult>({
    intent: 'config.auth.refreshToken',
    data: { refreshToken },
  });
}
