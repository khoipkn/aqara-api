import { callApi } from '../aqara/client.js';
import { config } from '../config.js';

async function main() {
  const token = config.aqara.accessToken;
  const subjectId = process.argv[2];
  const resourceId = process.argv[3];
  const value = process.argv[4];

  if (!token || !subjectId || !resourceId || value === undefined) {
    console.error('Usage: npm run example:control -- <deviceDid> <resourceId> <value>');
    console.error('Example: npm run example:control -- lumi.abc123 4.1.85 1');
    process.exit(1);
  }

  const res = await callApi({
    intent: 'write.resource.device',
    data: [{ subjectId, resources: [{ resourceId, value }] }],
  }, token);

  console.log(JSON.stringify(res, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
