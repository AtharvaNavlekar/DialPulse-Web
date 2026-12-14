import test from 'node:test';
import assert from 'node:assert/strict';
import {
  sanitizeMarketingEventPayload,
  sanitizeMarketingLeadPayload,
  validateCentralCrmBaseUrl,
  buildCentralCrmEndpointUrl,
  buildCentralCrmHeaders,
  DEFAULT_CENTRAL_CRM_EVENTS_PATH,
} from './contract';

test('sanitizeMarketingEventPayload validates allowed events and preserves FingerprintJS visitor context', () => {
  const res = sanitizeMarketingEventPayload(
    {
      eventName: 'page_view',
      path: '/pricing',
      pageTitle: 'Pricing | DialPulse',
      visitor: {
        visitorId: 'f896dd71a75aa23767f91fc770b0e88c',
        version: '5.3.0',
        confidenceScore: 0.7,
        timezone: 'Asia/Kolkata',
        screenResolution: '1440x900',
      },
      properties: { section: 'hero', count: 2, active: true },
    },
    'evt_fallback_1'
  );

  assert.equal(res.valid, true);
  if (res.valid) {
    assert.equal(res.payload.source, 'marketing-web');
    assert.equal(res.payload.eventId, 'evt_fallback_1');
    assert.equal(res.payload.visitor?.visitorId, 'f896dd71a75aa23767f91fc770b0e88c');
    assert.equal(res.payload.visitor?.confidenceScore, 0.7);
    assert.equal(res.payload.properties.section, 'hero');
  }
});

test('sanitizeMarketingEventPayload rejects unknown event names and malformed visitor IDs', () => {
  const badEvent = sanitizeMarketingEventPayload({ eventName: 'arbitrary_injection' }, 'evt_1');
  assert.equal(badEvent.valid, false);

  const badVisitor = sanitizeMarketingEventPayload(
    {
      eventName: 'page_view',
      path: '/security',
      visitor: { visitorId: '<script>alert(1)</script>', confidenceScore: 5 },
    },
    'evt_2'
  );
  assert.equal(badVisitor.valid, true);
  if (badVisitor.valid) {
    assert.equal(badVisitor.payload.visitor, null);
  }
});

test('sanitizeMarketingLeadPayload validates required contact fields and attaches visitor context', () => {
  const invalid = sanitizeMarketingLeadPayload({ firstName: 'Priya', email: 'invalid' }, 'lead_1');
  assert.equal(invalid.valid, false);

  const valid = sanitizeMarketingLeadPayload(
    {
      formType: 'home_demo_request',
      firstName: 'Priya',
      lastName: 'Nair',
      email: 'Priya@ApexRealty.in',
      companySize: '21 – 100 seats',
      path: '/',
      visitor: {
        visitorId: 'f896dd71a75aa23767f91fc770b0e88c',
        version: '5.3.0',
        confidenceScore: 0.7,
      },
    },
    'lead_2'
  );
  assert.equal(valid.valid, true);
  if (valid.valid) {
    assert.equal(valid.payload.email, 'priya@apexrealty.in');
    assert.equal(valid.payload.visitor?.visitorId, 'f896dd71a75aa23767f91fc770b0e88c');
  }
});

test('validateCentralCrmBaseUrl blocks metadata IPs, invalid schemes, and private networks in production', () => {
  assert.equal(validateCentralCrmBaseUrl('', 'development').valid, false);
  assert.equal(validateCentralCrmBaseUrl('javascript:alert(1)', 'development').valid, false);
  assert.equal(validateCentralCrmBaseUrl('http://169.254.169.254/latest', 'development').valid, false);
  assert.equal(validateCentralCrmBaseUrl('http://metadata.google.internal', 'development').valid, false);
  assert.equal(validateCentralCrmBaseUrl('http://localhost:4000', 'production').valid, false);
  assert.equal(validateCentralCrmBaseUrl('https://10.0.0.5', 'production').valid, false);

  const devOk = validateCentralCrmBaseUrl('http://localhost:4000/', 'development');
  assert.equal(devOk.valid, true);
  if (devOk.valid) {
    assert.equal(devOk.baseUrl, 'http://localhost:4000');
  }

  const prodOk = validateCentralCrmBaseUrl('https://central.dialpulse.com/', 'production');
  assert.equal(prodOk.valid, true);
  if (prodOk.valid) {
    assert.equal(
      buildCentralCrmEndpointUrl(prodOk.baseUrl, DEFAULT_CENTRAL_CRM_EVENTS_PATH),
      'https://central.dialpulse.com/api/platform/ingest/marketing-events'
    );
  }
});

test('buildCentralCrmHeaders includes source, requestId, and optional server ingest secret', () => {
  const withSecret = buildCentralCrmHeaders({ requestId: 'req_123', ingestSecret: 'sec_abc' });
  assert.equal(withSecret['X-DialPulse-Source'], 'marketing-web');
  assert.equal(withSecret['X-Request-Id'], 'req_123');
  assert.equal(withSecret['X-DialPulse-Ingest-Key'], 'sec_abc');

  const withoutSecret = buildCentralCrmHeaders({ requestId: 'req_456' });
  assert.equal('X-DialPulse-Ingest-Key' in withoutSecret, false);
});
