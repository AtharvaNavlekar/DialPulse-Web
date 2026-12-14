import { getTransientVisitorContext } from '@/lib/fingerprint/fingerprintService';
import type { EventName } from '@/lib/analytics';

function generateClientEventId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

function getCurrentPath(): string {
  if (typeof window === 'undefined') return '/';
  return `${window.location.pathname}${window.location.search || ''}` || '/';
}

function getCurrentReferrer(): string | undefined {
  if (typeof document === 'undefined') return undefined;
  return document.referrer || undefined;
}

function getCurrentTitle(): string | undefined {
  if (typeof document === 'undefined') return undefined;
  return document.title || undefined;
}

/**
 * Streams a real-time marketing event to our server-side Central CRM relay
 * (`POST /api/telemetry/events`) without persisting or displaying visitor data locally.
 */
export async function dispatchMarketingEvent(
  eventName: EventName,
  properties?: Record<string, unknown>
): Promise<void> {
  if (typeof window === 'undefined') return;

  const visitor = await getTransientVisitorContext(1500);
  const body = JSON.stringify({
    eventId: generateClientEventId('evt'),
    eventName,
    path: getCurrentPath(),
    referrer: getCurrentReferrer(),
    pageTitle: getCurrentTitle(),
    timestamp: new Date().toISOString(),
    visitor,
    properties: properties || {},
  });

  try {
    await fetch('/api/telemetry/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
    });
  } catch {
    // Non-blocking: Central CRM connectivity never interrupts visitor browsing
  }
}

export interface LeadSubmissionPayload {
  formType: 'home_demo_request' | 'contact_inquiry';
  firstName: string;
  lastName: string;
  email: string;
  company?: string;
  companySize?: string;
  message?: string;
}

/**
 * Streams a real-time validated lead submission + silent FingerprintJS visitor context
 * to our server-side Central CRM relay (`POST /api/telemetry/leads`).
 */
export async function dispatchMarketingLead(
  lead: LeadSubmissionPayload
): Promise<{ accepted: boolean; forwarded: boolean }> {
  if (typeof window === 'undefined') {
    return { accepted: false, forwarded: false };
  }

  const visitor = await getTransientVisitorContext(1500);
  const body = JSON.stringify({
    leadEventId: generateClientEventId('lead'),
    ...lead,
    path: getCurrentPath(),
    referrer: getCurrentReferrer(),
    timestamp: new Date().toISOString(),
    visitor,
  });

  try {
    const res = await fetch('/api/telemetry/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
    });
    if (!res.ok) return { accepted: false, forwarded: false };
    const data = (await res.json()) as { accepted?: boolean; forwarded?: boolean };
    return {
      accepted: Boolean(data.accepted),
      forwarded: Boolean(data.forwarded),
    };
  } catch {
    return { accepted: false, forwarded: false };
  }
}
