# BUG-002: Seller can bid on their own listing

- **Severity:** High
- **Requirement:** REQ-B3
- **Found in:** app v0.1, 2026-12-10
- **Status:** Open

## Steps
1. Seller `seller1` owns listing 1.
2. `seller1` bids 6,000 on listing 1.

## Expected
403, bid rejected.

## Actual
201, bid accepted. Seller can inflate the price.

## Evidence
Automated test: TC-B05 in tests/bidding.test.js (run `npm test`)
