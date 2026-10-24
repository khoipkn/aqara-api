import { callApi } from '../aqara/client.js';
import { config } from '../config.js';

async function main() {
  const token = config.aqara.accessToken;
  if (!token) {
    console.error('Set AQARA_ACCESS_TOKEN in .env first (run example:auth-code then example:token).');
    process.exit(1);
  }

  const res = await callApi({
    intent: 'query.device.info',
    data: { pageNum: 1, pageSize: 50 },
  }, token);

  console.log(JSON.stringify(res, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
