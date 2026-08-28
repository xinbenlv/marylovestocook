import { serve } from '@hono/node-server';
import { serveStatic } from '@hono/node-server/serve-static';
import { Hono } from 'hono';

const app = new Hono();

app.use('/*', serveStatic({ root: './dist' }));
app.notFound((c) => c.redirect('/'));

const port = Number(process.env.PORT ?? 4321);
serve({ fetch: app.fetch, port, hostname: '0.0.0.0' }, (info) => {
  console.log(`marylovestocook listening on http://0.0.0.0:${info.port}`);
});
