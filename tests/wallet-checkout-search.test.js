const test = require('node:test');
const assert = require('node:assert');
const { seed } = require('../app/store');
const logic = require('../app/logic');

test('TC-W01 top-up adds to wallet', () => {
  const db = seed();
  assert.strictEqual(logic.topUp(db, 'bayo', 5000).body.wallet, 25000);
});

test('TC-W02 negative top-up is rejected', () => {
  const db = seed();
  const r = logic.topUp(db, 'bayo', -5000);
  assert.strictEqual(r.status, 400);
  assert.strictEqual(db.users.bayo.wallet, 20000);
});

test('TC-W03 zero top-up is rejected', () => {
  assert.strictEqual(logic.topUp(seed(), 'bayo', 0).status, 400);
});

test('TC-C01 only the winning bidder can check out', () => {
  const db = seed();
  logic.placeBid(db, 1, 'ada', 6000);
  assert.strictEqual(logic.checkout(db, 1, 'bayo').status, 403);
});

test('TC-C02 checkout deducts bid plus shipping', () => {
  const db = seed();
  logic.placeBid(db, 1, 'ada', 6000);
  const r = logic.checkout(db, 1, 'ada');
  assert.strictEqual(r.status, 200);
  assert.strictEqual(r.body.total, 7500);
  assert.strictEqual(db.users.ada.wallet, 50000 - 7500);
});

test('TC-C03 checkout with wallet below total returns 402', () => {
  const db = seed();
  logic.placeBid(db, 1, 'ada', 6000);
  db.users.ada.wallet = 7000; // covers the bid but not bid + shipping
  assert.strictEqual(logic.checkout(db, 1, 'ada').status, 402);
});

test('TC-C04 listing is marked sold after checkout', () => {
  const db = seed();
  logic.placeBid(db, 1, 'ada', 6000);
  logic.checkout(db, 1, 'ada');
  assert.strictEqual(db.listings.find((l) => l.id === 1).status, 'sold');
});

test('TC-S01 search finds listing by lowercase text', () => {
  assert.strictEqual(logic.searchListings(seed().listings, 'tote').length, 1);
});

test('TC-S02 search ignores case', () => {
  assert.strictEqual(logic.searchListings(seed().listings, 'TOTE').length, 1);
});
