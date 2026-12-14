/**
 * DialPulse Marketing -> DialPulse Central CRM Real-Time Telemetry Contract
 *
 * Pure validation, sanitization, and URL safety guards shared between
 * the Express server-side relay (`server.ts`) and unit tests.
 */

export const CENTRAL_CRM_SOURCE = 'marketing-web' as const;
export const DEFAULT_CENTRAL_CRM_EVENTS_PATH = '/api/platform/ingest/marketing-events';
export const DEFAULT_CENTRAL_CRM_LEADS_PATH = '/api/platform/ingest/marketing-leads';

export const ALLOWED_MARKETING_EVENTS = new Set([
  'page_view',
  'hero_cta_click',
  'feature_view',
  'pricing_view',
  'billing_toggle',
  'plan_select',
  'comparison_expand',
  'pricing_faq_open',
  'enterprise_cta_click',
  'get_started_click',
  'demo_click',
  'demo_start',
  'form_submit',
  'login_click',
  'signup_click',
] as const);

export interface VisitorFingerprintContext {
  visitorId: string;
  version: string;
  confidenceScore: number;
  timezone?: string;
  language?: string;
  screenResolution?: string;
  platform?: string;
}

export interface MarketingEventEnvelope {
  eventId: string;
  source: typeof CENTRAL_CRM_SOURCE;
  eventName: string;
  path: string;
  referrer?: string;
  pageTitle?: string;
  timestamp: string;
  visitor: VisitorFingerprintContext | null;
  properties: Record<string, string | number | boolean | null>;
}

export interface MarketingLeadEnvelope {
  leadEventId: string;
  source: typeof CENTRAL_CRM_SOURCE;
  formType: 'home_demo_request' | 'contact_inquiry';
  firstName: string;
  lastName: string;
  email: string;
  company?: string;
  companySize?: string;
  message?: string;
  path: string;
  referrer?: string;
  timestamp: string;
  visitor: VisitorFingerprintContext | null;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const VISITOR_ID_PATTERN = /^[a-zA-Z0-9_-]{8,128}$/;

function sanitizeString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  // Strip ASCII control chars except basic whitespace, trim, and bound length
  return value.replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, maxLength);
}

function sanitizeOptionalString(value: unknown, maxLength: number): string | undefined {
  const cleaned = sanitizeString(value, maxLength);
  return cleaned ? cleaned : undefined;
}

function sanitizePath(value: unknown): string {
  const raw = sanitizeString(value, 512);
  if (!raw || !raw.startsWith('/')) return '/';
  return raw;
}

function sanitizeTimestamp(value: unknown): string {
  if (typeof value === 'string') {
    const parsed = Date.parse(value);
    if (Number.isFinite(parsed)) {
      return new Date(parsed).toISOString();
    }
  }
  return new Date().toISOString();
}

export function sanitizeVisitorContext(input: unknown): VisitorFingerprintContext | null {
  if (!input || typeof input !== 'object') return null;
  const raw = input as Record<string, unknown>;
  const visitorId = sanitizeString(raw.visitorId, 128);
  if (!VISITOR_ID_PATTERN.test(visitorId)) return null;

  const rawScore = typeof raw.confidenceScore === 'number' ? raw.confidenceScore : 0;
  const confidenceScore = Number.isFinite(rawScore)
    ? Math.max(0, Math.min(1, Number(rawScore.toFixed(4))))
    : 0;

  return {
    visitorId,
    version: sanitizeString(raw.version, 32) || 'unknown',
    confidenceScore,
    timezone: sanitizeOptionalString(raw.timezone, 64),
    language: sanitizeOptionalString(raw.language, 32),
    screenResolution: sanitizeOptionalString(raw.screenResolution, 32),
    platform: sanitizeOptionalString(raw.platform, 64),
  };
}

function sanitizeFlatProperties(
  input: unknown
): Record<string, string | number | boolean | null> {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return {};
  const result: Record<string, string | number | boolean | null> = {};
  const entries = Object.entries(input as Record<string, unknown>).slice(0, 20);
  for (const [rawKey, rawVal] of entries) {
    const key = sanitizeString(rawKey, 64);
    if (!key) continue;
    if (typeof rawVal === 'string') {
      result[key] = sanitizeString(rawVal, 200);
    } else if (typeof rawVal === 'number' && Number.isFinite(rawVal)) {
      result[key] = rawVal;
    } else if (typeof rawVal === 'boolean') {
      result[key] = rawVal;
    } else if (rawVal === null) {
      result[key] = null;
    }
  }
  return result;
}

export function sanitizeMarketingEventPayload(
  input: unknown,
  fallbackEventId: string
): { valid: true; payload: MarketingEventEnvelope } | { valid: false; error: string } {
  if (!input || typeof input !== 'object') {
    return { valid: false, error: 'Event payload must be a JSON object.' };
  }

  const raw = input as Record<string, unknown>;
  const eventName = sanitizeString(raw.eventName, 64);
  if (!eventName || !ALLOWED_MARKETING_EVENTS.has(eventName as never)) {
    return { valid: false, error: 'Unsupported or missing eventName.' };
  }

  const eventId = sanitizeString(raw.eventId, 128) || fallbackEventId;

  return {
    valid: true,
    payload: {
      eventId,
      source: CENTRAL_CRM_SOURCE,
      eventName,
      path: sanitizePath(raw.path),
      referrer: sanitizeOptionalString(raw.referrer, 512),
      pageTitle: sanitizeOptionalString(raw.pageTitle, 200),
      timestamp: sanitizeTimestamp(raw.timestamp),
      visitor: sanitizeVisitorContext(raw.visitor),
      properties: sanitizeFlatProperties(raw.properties),
    },
  };
}

export function sanitizeMarketingLeadPayload(
  input: unknown,
  fallbackLeadEventId: string
): { valid: true; payload: MarketingLeadEnvelope } | { valid: false; error: string } {
  if (!input || typeof input !== 'object') {
    return { valid: false, error: 'Lead payload must be a JSON object.' };
  }

  const raw = input as Record<string, unknown>;
  const formType =
    raw.formType === 'contact_inquiry' ? 'contact_inquiry' : 'home_demo_request';
  const firstName = sanitizeString(raw.firstName, 80);
  const lastName = sanitizeString(raw.lastName, 80);
  const email = sanitizeString(raw.email, 254).toLowerCase();

  if (!firstName || !lastName || !EMAIL_PATTERN.test(email)) {
    return {
      valid: false,
      error: 'Valid firstName, lastName, and email are required.',
    };
  }

  return {
    valid: true,
    payload: {
      leadEventId: sanitizeString(raw.leadEventId, 128) || fallbackLeadEventId,
      source: CENTRAL_CRM_SOURCE,
      formType,
      firstName,
      lastName,
      email,
      company: sanitizeOptionalString(raw.company, 140),
      companySize: sanitizeOptionalString(raw.companySize, 64),
      message: sanitizeOptionalString(raw.message, 2000),
      path: sanitizePath(raw.path),
      referrer: sanitizeOptionalString(raw.referrer, 512),
      timestamp: sanitizeTimestamp(raw.timestamp),
      visitor: sanitizeVisitorContext(raw.visitor),
    },
  };
}

/**
 * Validates the server-configured DialPulse Central CRM base URL.
 * Blocks cloud metadata/link-local hosts and non-HTTP(S) schemes.
 */
export function validateCentralCrmBaseUrl(
  rawUrl: string | undefined,
  nodeEnv: string = 'development'
): { valid: true; baseUrl: string } | { valid: false; reason: string } {
  const trimmed = (rawUrl || '').trim();
  if (!trimmed) {
    return { valid: false, reason: 'CENTRAL_CRM_BASE_URL is not configured.' };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { valid: false, reason: 'CENTRAL_CRM_BASE_URL is not a valid URL.' };
  }

  const isProd = nodeEnv.toLowerCase() === 'production';
  if (parsed.protocol !== 'https:' && !(parsed.protocol === 'http:' && !isProd)) {
    return {
      valid: false,
      reason: isProd
        ? 'CENTRAL_CRM_BASE_URL must use https:// in production.'
        : 'CENTRAL_CRM_BASE_URL must use http:// or https://.',
    };
  }

  const host = parsed.hostname.toLowerCase();
  if (
    host === '169.254.169.254' ||
    host === 'metadata.google.internal' ||
    host === 'metadata' ||
    host === '0.0.0.0' ||
    host.startsWith('169.254.') ||
    host.startsWith('fe80:') ||
    host === '::'
  ) {
    return {
      valid: false,
      reason: 'CENTRAL_CRM_BASE_URL cannot target metadata or link-local addresses.',
    };
  }

  if (
    isProd &&
    (host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host))
  ) {
    return {
      valid: false,
      reason: 'CENTRAL_CRM_BASE_URL cannot target loopback or private networks in production.',
    };
  }

  // Strip trailing slash for deterministic endpoint joining
  const normalized = `${parsed.origin}${parsed.pathname.replace(/\/+$/, '')}`;
  return { valid: true, baseUrl: normalized };
}

export function buildCentralCrmEndpointUrl(baseUrl: string, routePath: string): string {
  const safePath = routePath.startsWith('/') ? routePath : `/${routePath}`;
  return `${baseUrl.replace(/\/+$/, '')}${safePath}`;
}

export function buildCentralCrmHeaders(options: {
  requestId: string;
  ingestSecret?: string;
}): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'X-DialPulse-Source': CENTRAL_CRM_SOURCE,
    'X-Request-Id': options.requestId,
  };
  const secret = (options.ingestSecret || '').trim();
  if (secret) {
    headers['X-DialPulse-Ingest-Key'] = secret;
  }
  return headers;
}
