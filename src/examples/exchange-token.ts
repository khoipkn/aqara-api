import { exchangeAuthCode } from '../aqara/auth.js';

async function main() {
  const authCode = process.argv[2];
  const account = process.argv[3];
  const accountTypeArg = process.argv[4] ?? '1';
  const accountType = Number(accountTypeArg) as 0 | 1 | 2;

  if (!authCode) {
    console.error('Usage: npm run example:token -- <authCode> [account] [0|1|2]');
    process.exit(1);
  }

  const res = await exchangeAuthCode(authCode, account, accountType);
  console.log(JSON.stringify(res, null, 2));

  if (res.code === 0 && res.result?.accessToken) {
    console.log('\nAdd this to your .env:');
    console.log('AQARA_ACCESS_TOKEN=' + res.result.accessToken);
    console.log('\nRefresh token (store it somewhere safe):');
    console.log(res.result.refreshToken);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
