# BUG-001: Minimum bid increment is not enforced

- **Severity:** High
- **Requirement:** REQ-B1
- **Found in:** app v0.1, 2026-12-10
- **Status:** Open

## Steps
1. Listing 1 has current bid 5,000 and increment 500.
2. Ada bids 5,000, then bids 5,200.

## Expected
Both bids are rejected with 400. A bid must be at least current bid + increment (5,500).

## Actual
Both bids are accepted with 201. Only bids below the current bid are rejected.

## Evidence
Automated test: TC-B02, TC-B03 in tests/bidding.test.js (run `npm test`)
