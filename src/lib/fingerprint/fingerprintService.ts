import FingerprintJS, { type GetResult } from '@fingerprintjs/fingerprintjs';
import type { VisitorFingerprintContext } from '@/lib/centralCrm/contract';

/**
 * Silent, memory-only FingerprintJS resolver.
 *
 * Visitor identifiers and device attributes are NEVER written to localStorage,
 * sessionStorage, cookies, or rendered in the DOM on this marketing site.
 * They exist solely in transient runtime memory so real-time events and leads
 * can be relayed to DialPulse Central CRM.
 */

let inflightPromise: Promise<VisitorFingerprintContext | null> | null = null;
let memoryContext: VisitorFingerprintContext | null = null;

function extractStringComponent(result: GetResult, key: string): string | undefined {
  const comp = (result.components as Record<string, { value?: unknown } | undefined>)[key];
  if (!comp || comp.value === undefined || comp.value === null) return undefined;
  if (typeof comp.value === 'string') return comp.value.trim() || undefined;
  if (Array.isArray(comp.value)) {
    if (key === 'screenResolution' && comp.value.length === 2) {
      return `${comp.value[0]}x${comp.value[1]}`;
    }
    if (key === 'languages') {
      const first = comp.value.flat()[0];
      return typeof first === 'string' ? first : undefined;
    }
  }
  return undefined;
}

async function computeTransientContext(): Promise<VisitorFingerprintContext | null> {
  try {
    const agent = await FingerprintJS.load();
    const result = await agent.get();
    const ctx: VisitorFingerprintContext = {
      visitorId: result.visitorId,
      version: result.version,
      confidenceScore: result.confidence.score,
      timezone: extractStringComponent(result, 'timezone'),
      language: extractStringComponent(result, 'languages'),
      screenResolution: extractStringComponent(result, 'screenResolution'),
      platform: extractStringComponent(result, 'platform'),
    };
    memoryContext = ctx;
    return ctx;
  } catch {
    return null;
  }
}

export function warmTransientVisitorContext(): void {
  if (!inflightPromise && !memoryContext) {
    inflightPromise = computeTransientContext();
  }
}

export async function getTransientVisitorContext(
  timeoutMs = 1500
): Promise<VisitorFingerprintContext | null> {
  if (memoryContext) return memoryContext;
  if (!inflightPromise) {
    inflightPromise = computeTransientContext();
  }

  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const timeoutPromise = new Promise<null>((resolve) => {
      timer = setTimeout(() => resolve(null), timeoutMs);
    });
    return await Promise.race([inflightPromise, timeoutPromise]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}
