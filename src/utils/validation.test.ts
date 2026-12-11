import test from 'node:test';
import assert from 'node:assert/strict';
import { validateContactForm } from './validation';

test('validateContactForm rejects empty or invalid submissions', () => {
  const result = validateContactForm({
    fullName: '',
    email: 'invalid-email',
    phone: '',
    category: '',
    programmeSlug: '',
    message: 'Short',
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.category);
  assert.ok(result.errors.message);
});

test('validateContactForm accepts valid enquiry payload', () => {
  const result = validateContactForm({
    fullName: 'Chisomo Banda',
    email: 'chisomo@example.org',
    phone: '',
    category: 'Partnership opportunity',
    programmeSlug: '',
    message: 'We would like to discuss supporting creative skills development in Mtandire Township.',
  });

  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});

test('validateContactForm enforces contact_enquiries length constraints', () => {
  const result = validateContactForm({
    fullName: `A${'b'.repeat(120)}`,
    email: `${'a'.repeat(309)}@example.org`,
    phone: '1'.repeat(41),
    category: 'General enquiry',
    programmeSlug: 'p'.repeat(101),
    message: 'm'.repeat(5001),
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.programmeSlug);
  assert.ok(result.errors.message);
});

test('validateContactForm accepts values at the database length limits', () => {
  const result = validateContactForm({
    fullName: 'N'.repeat(120),
    email: `${'a'.repeat(315)}@e.co`,
    phone: '1'.repeat(40),
    category: 'General enquiry',
    programmeSlug: 'p'.repeat(100),
    message: `This is a message.${'m'.repeat(4982)}`,
  });

  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});
