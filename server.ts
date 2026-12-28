import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  generateWorkflowBlueprintSummary,
  validateContactForm,
} from './src/utils/clavionLogic.ts';
import { isValidServicePath } from './src/data/serviceIndex.ts';
import { TOOL_PATHS } from './src/data/tools.ts';
import { allowRequest, checkSite } from './src/server/siteCheck.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export interface StoredLead {
  id: string;
  name: string;
  email: string;
  company: string;
  plan: string;
  message: string;
  receivedAt: string;
}

const storedLeads: StoredLead[] = [];

const KNOWN_PAGE_PATHS = new Set([
  '/',
  '/index.html',
  '/about',
  '/blog',
  '/contact',
  '/pricing',
  '/cookie-policy',
  '/terms',
  '/privacy',
  '/data-protection',
  '/disclaimer',
]);

// Blog post slug pattern: /blog/slug
const isBlogPostPath = (path: string) => path.startsWith('/blog/');

const isKnownPath = (path: string) =>
  KNOWN_PAGE_PATHS.has(path) || TOOL_PATHS.includes(path) || isBlogPostPath(path) || isValidServicePath(path);

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Lead capture API endpoint (DEF-1)
  app.post('/api/contact', (req, res) => {
    const { name = '', email = '', company = '', plan = 'General Inquiry', message = '' } = req.body || {};
    const validation = validateContactForm({ name, email, company, plan, message });

    if (!validation.valid) {
      res.status(400).json({
        ok: false,
        error: validation.error || 'Invalid form submission.',
      });
      return;
    }

    const newLead: StoredLead = {
      id: `lead_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      name: String(name).trim(),
      email: String(email).trim(),
      company: String(company || '').trim(),
      plan: String(plan || 'General Inquiry').trim(),
      message: String(message).trim(),
      receivedAt: new Date().toISOString(),
    };

    storedLeads.push(newLead);

    res.status(201).json({
      ok: true,
      id: newLead.id,
      receivedAt: newLead.receivedAt,
      lead: newLead,
    });
  });

  app.get('/api/contact', (_req, res) => {
    res.status(200).json({
      ok: true,
      count: storedLeads.length,
      leads: storedLeads,
    });
  });

  // Free tool: reads a public page the way an AI crawler does
  app.get('/api/site-check', async (req, res) => {
    if (!allowRequest(req.ip ?? 'unknown')) {
      res.status(429).json({ ok: false, error: 'That is a lot of checks. Please wait a minute.' });
      return;
    }
    const report = await checkSite(String(req.query.site ?? '').slice(0, 300));
    res.set('Cache-Control', 'no-store').status(report.ok ? 200 : 422).json(report);
  });

  // Interactive AI workflow prompt endpoint (DEF-7)
  app.post('/api/workflow-preview', (req, res) => {
    const promptText = String(req.body?.prompt || '');
    const blueprint = generateWorkflowBlueprintSummary(promptText);
    res.status(200).json({
      ok: true,
      prompt: promptText,
      ...blueprint,
    });
  });

  // Serve public static assets (robots.txt, sitemap.xml, manifest.json, favicon.ico, assets/*)
  const publicDir = path.resolve(__dirname, 'public');
  app.use(express.static(publicDir));

  // SEO files
  app.get('/robots.txt', (req, res) => {
    res.sendFile(path.join(publicDir, 'robots.txt'));
  });

  app.get('/sitemap.xml', (req, res) => {
    res.sendFile(path.join(publicDir, 'sitemap.xml'));
  });

  app.get('/llms.txt', (req, res) => {
    res.sendFile(path.join(publicDir, 'llms.txt'));
  });

  app.get('/manifest.json', (req, res) => {
    res.sendFile(path.join(publicDir, 'manifest.json'));
  });

  const isProduction = process.env.NODE_ENV === 'production';

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });

    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      try {
        const reqPath = req.originalUrl.split('?')[0].replace(/\/+$/, '') || '/';
        const isKnownRoute = isKnownPath(reqPath);

        const templatePath = path.resolve(__dirname, 'index.html');
        let template = fs.readFileSync(templatePath, 'utf-8');
        template = await vite.transformIndexHtml(req.originalUrl, template);

        res
          .status(isKnownRoute ? 200 : 404)
          .set({ 'Content-Type': 'text/html' })
          .end(template);
      } catch (err) {
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false, redirect: false }));

    app.use('*', (req, res) => {
      const reqPath = req.originalUrl.split('?')[0].replace(/\/+$/, '') || '/';
      const file = path.join(distDir, decodeURIComponent(reqPath), 'index.html');

      // Every real page was pre-rendered at build time; anything else is a 404.
      if (file.startsWith(distDir) && fs.existsSync(file)) {
        res.sendFile(file);
      } else {
        res.status(404).sendFile(path.join(distDir, '404.html'));
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`HeyDots server running on http://localhost:${PORT}`);
  });
}

startServer();
