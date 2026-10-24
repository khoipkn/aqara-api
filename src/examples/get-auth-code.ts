import { requestAuthCode } from '../aqara/auth.js';

async function main() {
  const account = process.argv[2];
  const accountTypeArg = process.argv[3] ?? '1';
  const accountType = Number(accountTypeArg) as 0 | 1 | 2;

  if (!account) {
    console.error('Usage: npm run example:auth-code -- <email-or-phone> [0|1|2]');
    console.error('  accountType: 0 = China phone, 1 = email (default), 2 = other-country phone');
    process.exit(1);
  }

  const res = await requestAuthCode(account, accountType);
  console.log(JSON.stringify(res, null, 2));
  if (res.code === 0) {
    console.log('\nAqara will send a verification code to ' + account + '.');
    console.log('Run: npm run example:token -- <code> ' + account);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
