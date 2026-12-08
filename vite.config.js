// vite.config.js
import 'dotenv/config';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { handleContact } from './api/contact-mail.js';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

function readJson(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > 20_000) {
        reject(new Error('too-large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('bad-json'));
      }
    });
    req.on('error', reject);
  });
}

function contactDevApi() {
  const attach = (middlewares) => {
    middlewares.use('/api/contact', async (req, res) => {
      res.setHeader('Content-Type', 'application/json');
      if (req.method !== 'POST') {
        res.statusCode = 405;
        res.end(JSON.stringify({ error: 'Méthode non autorisée.' }));
        return;
      }
      try {
        const body = await readJson(req);
        const result = await handleContact(body, {
          ip: req.socket?.remoteAddress || 'local',
          origin: req.headers.origin,
        });
        res.statusCode = result.status;
        res.end(JSON.stringify(result.body));
      } catch (error) {
        console.error('Envoi du formulaire impossible', error?.code || error?.name);
        res.statusCode = 400;
        res.end(JSON.stringify({ error: 'Requête invalide.' }));
      }
    });
  };

  return {
    name: 'contact-dev-api',
    configureServer(server) {
      attach(server.middlewares);
    },
    configurePreviewServer(server) {
      attach(server.middlewares);
    },
  };
}

export default defineConfig({
  plugins: [vue(), contactDevApi()],
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@import "@/assets/styles/_utils.scss";`,
        silenceDeprecations: ['import'],
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(rootDir, 'src'),
    },
  },
});