import express from 'express';
import type { Request, Response } from 'express';
import { config } from '../config.js';

const app = express();

app.use(
  express.json({
    limit: '1mb',
    verify: (req: Request, _res, buf) => {
      (req as Request & { rawBody?: Buffer }).rawBody = buf;
    },
  })
);

app.get('/health', (_req, res) => res.json({ ok: true }));

app.post(config.webhook.path, (req: Request, res: Response) => {
  const event = req.body;
  console.log('---');
  console.log(`[${new Date().toISOString()}] Aqara push`);
  console.log('headers:', JSON.stringify(req.headers, null, 2));
  console.log('body:', JSON.stringify(event, null, 2));

  // Aqara expects { code: 0, message: 'Success' } to acknowledge.
  // If you skip this or return non-zero, Aqara will retry the push.
  res.json({ code: 0, message: 'Success' });

  // TODO: route by event.eventType / event.data — examples of what comes through:
  //   - resource events (device state changed)
  //   - device online/offline
  //   - gateway events
  //   - subscribed third-party events
  // Do real work async after responding so retries don't queue up if your handler is slow.
});

app.listen(config.webhook.port, () => {
  console.log(`Aqara webhook listening on http://localhost:${config.webhook.port}${config.webhook.path}`);
  console.log('Expose with: ngrok http ' + config.webhook.port);
  console.log('Then register the public URL in Aqara console -> Message push.');
});
