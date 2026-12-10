# Requirements (v0.1)

All money is naira, test money only. IDs below are used by the test cases.

## Listings
- REQ-L1: `GET /api/listings` returns all listings.
- REQ-L2: `GET /api/listings?q=text` filters by title. Search ignores upper and lower case.
- REQ-L3: `GET /api/listings/:id` returns one listing, or 404 if it does not exist.

## Bidding
- REQ-B1: A bid must be at least the current bid plus the listing's minimum increment.
- REQ-B2: Bids are only accepted while the auction is live. Ended auctions return 409.
- REQ-B3: A seller cannot bid on their own listing (403).
- REQ-B4: A bidder cannot bid more than their wallet balance (402).
- REQ-B5: The amount must be a number (400 otherwise).
- REQ-B6: A successful bid updates the current bid and the leader (201).

## Wallet
- REQ-W1: Top-up adds the amount to the wallet balance.
- REQ-W2: Top-up amount must be a number greater than zero (400 otherwise).

## Checkout
- REQ-C1: Only the winning bidder can check out (403 otherwise).
- REQ-C2: Total = winning bid + shipping fee.
- REQ-C3: The full total is deducted from the wallet. If the wallet is lower than the total, return 402.
- REQ-C4: After checkout the listing status becomes `sold`.
