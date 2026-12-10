# BUG-005: Listing search is case sensitive

- **Severity:** Medium
- **Requirement:** REQ-L2
- **Found in:** app v0.1, 2026-12-10
- **Status:** Open

## Steps
1. GET /api/listings?q=tote
2. GET /api/listings?q=TOTE

## Expected
Both return listing 1 (Ankara Print Tote Bag).

## Actual
Both return nothing. Only an exact-case match like `Tote` works.

## Evidence
Automated test: TC-S01, TC-S02 in tests/wallet-checkout-search.test.js (run `npm test`)
