import { callApi } from '../aqara/client.js';

// For "Estate" project type: project-level token (no end-user OAuth).
// If this fails with "intent not found" or similar, your project type doesn't support it.
async function main() {
  const res = await callApi({ intent: 'config.auth.getOpenAccessToken', data: {} });
  console.log(JSON.stringify(res, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
