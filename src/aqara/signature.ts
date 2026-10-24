import crypto from 'node:crypto';

// Aqara Open API signature:
//   StringToSign = ["Accesstoken={token}&"] + "Appid={appId}&Keyid={keyId}&Nonce={nonce}&Time={time}" + AppKey
//   Sign = md5(StringToSign.toLowerCase())
// AccessToken segment is omitted for endpoints called before login (e.g. config.auth.getToken).
export function signRequest(params: {
  accessToken?: string;
  appId: string;
  keyId: string;
  appKey: string;
  nonce: string;
  time: string;
}): string {
  const parts: string[] = [];
  if (params.accessToken) parts.push(`Accesstoken=${params.accessToken}`);
  parts.push(`Appid=${params.appId}`);
  parts.push(`Keyid=${params.keyId}`);
  parts.push(`Nonce=${params.nonce}`);
  parts.push(`Time=${params.time}`);
  const stringToSign = (parts.join('&') + params.appKey).toLowerCase();
  return crypto.createHash('md5').update(stringToSign).digest('hex');
}

export function newNonce(): string {
  return crypto.randomBytes(16).toString('hex');
}
