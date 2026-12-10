# Test cases: Bidding, Wallet, Checkout, Search

Seed data: users `ada` (50,000), `bayo` (20,000), `seller1` (0). Listing 1 live, start 5,000, increment 500, seller `seller1`. Listing 3 ended.

| ID | Req | Steps | Expected |
|---|---|---|---|
| TC-B01 | REQ-B1 | Ada bids 5,500 on listing 1 | 201, current bid 5,500 |
| TC-B02 | REQ-B1 | Ada bids 5,000 (equal to current) on listing 1 | 400, bid rejected |
| TC-B03 | REQ-B1 | Ada bids 5,200 (below increment) on listing 1 | 400, bid rejected |
| TC-B04 | REQ-B2 | Ada bids 20,000 on listing 3 (ended) | 409 |
| TC-B05 | REQ-B3 | `seller1` bids 6,000 on listing 1 | 403 |
| TC-B06 | REQ-B4 | Bayo bids 25,000 on listing 1 (wallet 20,000) | 402 |
| TC-B07 | REQ-B5 | Ada bids "abc" | 400 |
| TC-B08 | REQ-B6 | Ada bids 6,000, then GET listing 1 | leader `ada`, current bid 6,000 |
| TC-W01 | REQ-W1 | Top up bayo by 5,000 | wallet 25,000 |
| TC-W02 | REQ-W2 | Top up bayo by -5,000 | 400, wallet unchanged |
| TC-W03 | REQ-W2 | Top up bayo by 0 | 400 |
| TC-C01 | REQ-C1 | Bayo checks out listing 1 while Ada leads | 403 |
| TC-C02 | REQ-C2/C3 | Ada wins listing 1 at 6,000, then checks out | total 7,500, wallet 50,000 - 7,500 |
| TC-C03 | REQ-C3 | Win an item, drop wallet below total, check out | 402 |
| TC-C04 | REQ-C4 | After a good checkout, GET the listing | status `sold` |
| TC-S01 | REQ-L2 | Search `q=tote` | listing 1 returned |
| TC-S02 | REQ-L2 | Search `q=TOTE` | listing 1 returned |
| TC-S03 | REQ-L3 | GET listing 999 | 404 |
