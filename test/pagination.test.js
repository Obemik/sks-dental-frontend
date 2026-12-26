import test from 'node:test';
import assert from 'node:assert/strict';
import { fetchAllPages } from '../src/utils/pagination.js';

test('loads the complete catalog beyond the API limit in order', async () => {
  const records = Array.from({ length: 123 }, (_, id) => ({ id: id + 1 }));
  const calls = [];
  const result = await fetchAllPages(async ({ limit, page }) => {
    calls.push({ limit, page });
    return { items: records.slice((page - 1) * limit, page * limit), total: records.length };
  });
  assert.deepEqual(result, { items: records, total: 123 });
  assert.deepEqual(calls, [1, 2, 3].map((page) => ({ limit: 50, page })));
});

test('an empty catalog needs only one request', async () => {
  let calls = 0;
  const result = await fetchAllPages(async () => {
    calls += 1;
    return { items: [], total: 0 };
  });
  assert.deepEqual(result, { items: [], total: 0 });
  assert.equal(calls, 1);
});

test('an exact page boundary does not request an extra page', async () => {
  let calls = 0;
  await fetchAllPages(async () => {
    calls += 1;
    return { items: Array.from({ length: 50 }, (_, id) => ({ id })), total: 50 };
  });
  assert.equal(calls, 1);
});

test('a later network failure rejects instead of showing a partial catalog as complete', async () => {
  let calls = 0;
  const failure = new Error('Network unavailable');
  await assert.rejects(fetchAllPages(async () => {
    calls += 1;
    if (calls === 2) throw failure;
    return { items: [{ id: 1 }], total: 2 };
  }), failure);
});

test('an empty page with outstanding records rejects instead of looping', async () => {
  await assert.rejects(fetchAllPages(async () => ({ items: [], total: 1 })), /повний каталог/u);
});

test('malformed catalog metadata is rejected', async () => {
  for (const response of [{ items: [], total: -1 }, { items: [], total: '2' }, { items: null, total: 0 }]) {
    await assert.rejects(fetchAllPages(async () => response), /Некоректна відповідь/u);
  }
});
