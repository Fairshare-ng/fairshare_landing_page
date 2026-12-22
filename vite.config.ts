import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { processContactInquiry } from './server/contactHandler.mjs';

function contactApiPlugin(env: Record<string, string>) {
  return {
    name: 'fairshare-contact-api',
    configureServer(server: import('vite').ViteDevServer) {
      server.middlewares.use('/api/contact', async (req, res, next) => {
        if (req.method !== 'POST') {
          if (req.method === 'OPTIONS') {
            res.statusCode = 204;
            res.end();
            return;
          }
          return next();
        }

        try {
          const chunks: Buffer[] = [];
          for await (const chunk of req) {
            chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
          }
          const raw = Buffer.concat(chunks).toString('utf8');
          const body = raw ? JSON.parse(raw) : {};
          const mergedEnv = { ...process.env, ...env };
          const result = await processContactInquiry(body, mergedEnv);

          res.statusCode = result.httpStatus;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(result.data));
        } catch (err) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(
            JSON.stringify({
              ok: false,
              status: 'error',
              message: err instanceof Error ? err.message : 'Unexpected server error.',
            })
          );
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), contactApiPlugin(env)],
    server: {
      port: 5175,
      strictPort: false,
    },
  };
});
