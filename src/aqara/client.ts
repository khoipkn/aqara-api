import { config } from '../config.js';
import { signRequest, newNonce } from './signature.js';

export interface AqaraRequest<T = unknown> {
  intent: string;
  data?: T;
}

export interface AqaraResponse<T = unknown> {
  code: number;
  requestId: string;
  message: string;
  msgDetails?: string;
  result?: T;
}

export async function callApi<TResult = unknown, TData = unknown>(
  request: AqaraRequest<TData>,
  accessToken?: string
): Promise<AqaraResponse<TResult>> {
  const url = `https://${config.aqara.domain}/v3.0/open/api`;
  const time = Date.now().toString();
  const nonce = newNonce();
  const sign = signRequest({
    accessToken,
    appId: config.aqara.appId,
    keyId: config.aqara.keyId,
    appKey: config.aqara.appKey,
    nonce,
    time,
  });

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Appid: config.aqara.appId,
    Keyid: config.aqara.keyId,
    Nonce: nonce,
    Time: time,
    Sign: sign,
    Lang: 'en',
  };
  if (accessToken) headers.Accesstoken = accessToken;

  if (process.env.AQARA_DEBUG === '1') {
    console.error('--> POST ' + url);
    console.error('--> headers:', JSON.stringify(headers, null, 2));
    console.error('--> body:', JSON.stringify(request, null, 2));
  }

  const res = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify(request),
  });

  if (!res.ok) {
    throw new Error(`Aqara HTTP ${res.status}: ${await res.text()}`);
  }
  return (await res.json()) as AqaraResponse<TResult>;
}
