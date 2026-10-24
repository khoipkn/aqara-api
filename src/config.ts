import 'dotenv/config';

function required(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Missing required env var: ${name}. Copy .env.example to .env and fill it in.`);
  return v;
}

export const config = {
  aqara: {
    get appId() { return required('AQARA_APP_ID'); },
    get keyId() { return required('AQARA_KEY_ID'); },
    get appKey() { return required('AQARA_APP_KEY'); },
    domain: process.env.AQARA_DOMAIN || 'open-sg.aqara.com',
    accessToken: process.env.AQARA_ACCESS_TOKEN,
  },
  webhook: {
    port: Number(process.env.WEBHOOK_PORT || 3000),
    path: process.env.WEBHOOK_PATH || '/webhooks/aqara',
  },
};
