import 'dotenv/config';
import express from 'express';
import crypto from 'node:crypto';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  sanitizeMarketingEventPayload,
  sanitizeMarketingLeadPayload,
  validateCentralCrmBaseUrl,
  buildCentralCrmEndpointUrl,
  buildCentralCrmHeaders,
  DEFAULT_CENTRAL_CRM_EVENTS_PATH,
  DEFAULT_CENTRAL_CRM_LEADS_PATH,
} from './src/lib/centralCrm/contract.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DEFAULT_PORT = 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';
const isProd = NODE_ENV === 'production';

function resolveServerPort(rawPort: string | undefined, prodMode: boolean): number {
  if (!prodMode) {
    return DEFAULT_PORT;
  }

  if (rawPort === undefined || rawPort.trim() === '') {
    return DEFAULT_PORT;
  }

  const trimmed = rawPort.trim();
  if (!/^\d+$/.test(trimmed)) {
    throw new Error('Invalid PORT configuration: expected an integer between 1 and 65535.');
  }

  const parsed = Number.parseInt(trimmed, 10);
  if (!Number.isSafeInteger(parsed) || parsed < 1 || parsed > 65535) {
    throw new Error('Invalid PORT configuration: expected an integer between 1 and 65535.');
  }

  return parsed;
}

// Transient per-IP rate limiter (in memory only — never stores visitor profiles or PII)
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 120;
const ipWindowCounters = new Map<string, { count: number; resetAt: number }>();

function checkRelayRateLimit(ipKey: string): boolean {
  const now = Date.now();
  const current = ipWindowCounters.get(ipKey);
  if (!current || now >= current.resetAt) {
    ipWindowCounters.set(ipKey, { count: 1, resetAt: now + RATE_WINDOW_MS });
    if (ipWindowCounters.size > 5000) {
      for (const [key, entry] of ipWindowCounters) {
        if (now >= entry.resetAt) ipWindowCounters.delete(key);
      }
    }
    return true;
  }
  if (current.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  current.count += 1;
  return true;
}

async function forwardToCentralCrm(options: {
  routePath: string;
  body: unknown;
  requestId: string;
}): Promise<{ forwarded: boolean; status?: number; reason?: string }> {
  const urlCheck = validateCentralCrmBaseUrl(process.env.CENTRAL_CRM_BASE_URL, NODE_ENV);
  if (!urlCheck.valid) {
    return { forwarded: false, reason: 'central_crm_unconfigured' };
  }

  const endpointUrl = buildCentralCrmEndpointUrl(urlCheck.baseUrl, options.routePath);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetch(endpointUrl, {
      method: 'POST',
      headers: buildCentralCrmHeaders({
        requestId: options.requestId,
        ingestSecret: process.env.CENTRAL_CRM_INGEST_SECRET,
      }),
      body: JSON.stringify(options.body),
      signal: controller.signal,
    });

    if (!response.ok) {
      return {
        forwarded: false,
        status: response.status,
        reason: `upstream_http_${response.status}`,
      };
    }

    return { forwarded: true, status: response.status };
  } catch {
    return { forwarded: false, reason: 'upstream_unreachable' };
  } finally {
    clearTimeout(timer);
  }
}

async function startServer() {
  const port = resolveServerPort(process.env.PORT, isProd);
  const app = express();
  const httpServer = http.createServer(app);
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '32kb' }));

  // Health endpoint — reports configuration status only (never exposes URLs, secrets, or visitor data)
  app.get('/api/telemetry/health', (_req, res) => {
    const urlCheck = validateCentralCrmBaseUrl(process.env.CENTRAL_CRM_BASE_URL, NODE_ENV);
    res.json({
      service: 'dialpulse-marketing-relay',
      centralCrmConfigured: urlCheck.valid,
    });
  });

  // Real-time marketing event relay -> DialPulse Central CRM (zero local persistence)
  app.post('/api/telemetry/events', async (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRelayRateLimit(clientIp)) {
      return res.status(429).json({ accepted: false, error: 'RATE_LIMITED' });
    }

    const requestId = `req_${crypto.randomUUID()}`;
    const validated = sanitizeMarketingEventPayload(req.body, `evt_${crypto.randomUUID()}`);
    if (!validated.valid) {
      return res.status(400).json({ accepted: false, error: 'INVALID_EVENT_PAYLOAD' });
    }

    const eventsPath =
      (process.env.CENTRAL_CRM_EVENTS_PATH || '').trim() || DEFAULT_CENTRAL_CRM_EVENTS_PATH;
    const delivery = await forwardToCentralCrm({
      routePath: eventsPath,
      body: validated.payload,
      requestId,
    });

    return res.status(202).json({
      accepted: true,
      forwarded: delivery.forwarded,
      requestId,
    });
  });

  // Real-time marketing lead relay -> DialPulse Central CRM (zero local persistence)
  app.post('/api/telemetry/leads', async (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRelayRateLimit(clientIp)) {
      return res.status(429).json({ accepted: false, error: 'RATE_LIMITED' });
    }

    const requestId = `req_${crypto.randomUUID()}`;
    const validated = sanitizeMarketingLeadPayload(req.body, `lead_${crypto.randomUUID()}`);
    if (!validated.valid) {
      return res.status(400).json({ accepted: false, error: 'INVALID_LEAD_PAYLOAD' });
    }

    const leadsPath =
      (process.env.CENTRAL_CRM_LEADS_PATH || '').trim() || DEFAULT_CENTRAL_CRM_LEADS_PATH;
    const delivery = await forwardToCentralCrm({
      routePath: leadsPath,
      body: validated.payload,
      requestId,
    });

    return res.status(202).json({
      accepted: true,
      forwarded: delivery.forwarded,
      requestId,
    });
  });

  app.all('/api/*', (_req, res) => {
    res.status(404).json({ error: 'NOT_FOUND' });
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const allowedHosts = ['.run.app', 'localhost', '127.0.0.1'];
    if (process.env.APP_URL) {
      try {
        allowedHosts.push(new URL(process.env.APP_URL).hostname);
      } catch {
        // Ignore malformed APP_URL
      }
    }
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: { server: httpServer },
        allowedHosts,
        watch: process.env.DISABLE_HMR === 'true' ? null : {},
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  httpServer.listen(port, '0.0.0.0', () => {
    console.log(`[DialPulse Marketing Relay] Listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('[DialPulse Marketing Relay] Failed to start:', err);
  process.exit(1);
});
