import test from 'node:test';
import assert from 'node:assert/strict';
import { createBookingRequest } from '../src/api/booking.js';
import { subscribeToNews } from '../src/api/newsletter.js';

test('booking cannot report success without a server endpoint', async () => {
  await assert.rejects(createBookingRequest({ name: 'Test', phone: '+380671234567' }), /недоступний/u);
});

test('newsletter cannot report success without a server endpoint', async () => {
  await assert.rejects(subscribeToNews({ name: 'Test', email: 'test@example.com' }), /недоступна/u);
});
