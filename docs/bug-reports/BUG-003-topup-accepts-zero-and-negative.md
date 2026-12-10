# BUG-003: Wallet top-up accepts zero and negative amounts

- **Severity:** High
- **Requirement:** REQ-W2
- **Found in:** app v0.1, 2026-12-10
- **Status:** Open

## Steps
1. Top up `bayo` by -5,000, then by 0.

## Expected
400 for both, wallet unchanged.

## Actual
Negative top-up is accepted and lowers the wallet balance. Zero is accepted.

## Evidence
Automated test: TC-W02, TC-W03 in tests/wallet-checkout-search.test.js (run `npm test`)
