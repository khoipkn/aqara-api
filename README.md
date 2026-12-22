# aqara-api

A small TypeScript client and starter kit for the [Aqara Open API](https://developer.aqara.com/). It is meant to be easy to read, copy and extend.

This is an unofficial project and is not affiliated with Aqara. It is at an early stage: there are no automated tests yet, and it is not published to npm.

## What it covers

- Request signing (`src/aqara/signature.ts`)
- Auth code, access token and token refresh (`src/aqara/auth.ts`)
- A generic `callApi` function for any Aqara intent (`src/aqara/client.ts`)
- Example scripts for listing and controlling devices (`src/examples/`)
- A webhook receiver that acknowledges and logs Aqara push messages (`src/webhook/server.ts`)

## Setup

You need Node.js 20 or later and a project in the Aqara developer console.

```bash
git clone https://github.com/khoipkn/aqara-api.git
cd aqara-api
npm install
cp .env.example .env
```

Fill in `AQARA_APP_ID`, `AQARA_KEY_ID` and `AQARA_APP_KEY` in `.env`. Set `AQARA_DOMAIN` to the server for your region; the options are listed in `.env.example`.

## Usage

Request an auth code. Aqara sends it to the account's email or phone:

```bash
npm run example:auth-code -- you@example.com
```

Exchange the code for an access token, then put the token in `.env` as `AQARA_ACCESS_TOKEN`:

```bash
npm run example:token -- <code> you@example.com
```

List devices:

```bash
npm run example:devices
```

Control a device:

```bash
npm run example:control -- <deviceId> <resourceId> <value>
```

Call any other intent from your own code:

```ts
import { callApi } from './src/aqara/client.js';

const res = await callApi(
  { intent: 'query.device.info', data: { pageNum: 1, pageSize: 50 } },
  process.env.AQARA_ACCESS_TOKEN,
);
```

## Webhook receiver

```bash
npm run webhook
```

It listens on `http://localhost:3000/webhooks/aqara` by default. Expose it with a tunnel such as ngrok, then register the public URL under Message push in the Aqara console.

The receiver does not verify where a request came from, and it logs full headers and bodies. Add verification and trim the logging before using it in production.

## Security

Never commit `.env`. Setting `AQARA_DEBUG=1` prints request headers, including the access token, so do not share that output.

## License

[MIT](LICENSE)
