import test from 'node:test';
import assert from 'node:assert/strict';
import { validateDemoRequest } from './demoForm';

test('validateDemoRequest rejects empty fields with clear field-level messages', () => {
  const result = validateDemoRequest({
    firstName: '  ',
    lastName: '',
    email: '',
    companySize: '',
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.firstName);
  assert.ok(result.errors.lastName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.companySize);
});

test('validateDemoRequest rejects invalid email format', () => {
  const result = validateDemoRequest({
    firstName: 'Priya',
    lastName: 'Nair',
    email: 'not-an-email',
    companySize: '21 – 100 seats',
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.email);
  assert.equal(result.errors.firstName, undefined);
});

test('validateDemoRequest accepts and sanitizes valid input', () => {
  const result = validateDemoRequest({
    firstName: '  Priya ',
    lastName: ' Nair ',
    email: ' Priya@ApexRealty.in ',
    companySize: '21 – 100 seats',
  });

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
  assert.equal(result.sanitized.firstName, 'Priya');
  assert.equal(result.sanitized.lastName, 'Nair');
  assert.equal(result.sanitized.email, 'priya@apexrealty.in');
});
