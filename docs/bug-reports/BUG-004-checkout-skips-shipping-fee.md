# BUG-004: Checkout does not deduct the shipping fee

- **Severity:** Critical
- **Requirement:** REQ-C3
- **Found in:** app v0.1, 2026-12-10
- **Status:** Open

## Steps
1. Ada wins listing 1 at 6,000 (shipping 1,500).
2. Ada checks out.

## Expected
Total 7,500 is deducted. Wallet goes 50,000 to 42,500.

## Actual
Response says total 7,500 but only 6,000 is deducted. Wallet is 44,000. The shop loses the shipping fee on every order.

## Evidence
Automated test: TC-C02 in tests/wallet-checkout-search.test.js (run `npm test`)
