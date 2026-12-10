const test = require('node:test');
const assert = require('node:assert');
const { seed } = require('../app/store');
const logic = require('../app/logic');

const fresh = () => seed();

test('TC-B01 valid bid is accepted', () => {
  const r = logic.placeBid(fresh(), 1, 'ada', 5500);
  assert.strictEqual(r.status, 201);
  assert.strictEqual(r.body.currentBid, 5500);
});

test('TC-B02 bid equal to current bid is rejected', () => {
  const r = logic.placeBid(fresh(), 1, 'ada', 5000);
  assert.strictEqual(r.status, 400);
});

test('TC-B03 bid below minimum increment is rejected', () => {
  const r = logic.placeBid(fresh(), 1, 'ada', 5200);
  assert.strictEqual(r.status, 400);
});

test('TC-B04 bid on ended auction returns 409', () => {
  const r = logic.placeBid(fresh(), 3, 'ada', 20000);
  assert.strictEqual(r.status, 409);
});

test('TC-B05 seller cannot bid on own listing', () => {
  const r = logic.placeBid(fresh(), 1, 'seller1', 6000);
  assert.strictEqual(r.status, 403);
});

test('TC-B06 bid above wallet balance returns 402', () => {
  const r = logic.placeBid(fresh(), 1, 'bayo', 25000);
  assert.strictEqual(r.status, 402);
});

test('TC-B07 non-numeric amount returns 400', () => {
  const r = logic.placeBid(fresh(), 1, 'ada', 'abc');
  assert.strictEqual(r.status, 400);
});

test('TC-B08 successful bid updates leader and current bid', () => {
  const db = fresh();
  logic.placeBid(db, 1, 'ada', 6000);
  const l = db.listings.find((x) => x.id === 1);
  assert.strictEqual(l.leader, 'ada');
  assert.strictEqual(l.currentBid, 6000);
});
