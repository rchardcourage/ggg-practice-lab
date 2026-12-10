// Business rules for the mock GGG auction. Money is in naira (test money only).

function searchListings(listings, q) {
  if (!q) return listings;
  return listings.filter((l) => l.title.includes(q)); // search
}

function placeBid(db, listingId, userId, amount) {
  const listing = db.listings.find((l) => l.id === listingId);
  if (!listing) return { status: 404, body: { error: 'Listing not found' } };
  const user = db.users[userId];
  if (!user) return { status: 404, body: { error: 'User not found' } };
  if (typeof amount !== 'number' || Number.isNaN(amount)) {
    return { status: 400, body: { error: 'Amount must be a number' } };
  }
  if (listing.status !== 'live') {
    return { status: 409, body: { error: 'Auction is not live' } };
  }
  if (amount < listing.currentBid) {
    return { status: 400, body: { error: 'Bid too low' } };
  }
  if (amount > user.wallet) {
    return { status: 402, body: { error: 'Insufficient wallet balance' } };
  }
  listing.currentBid = amount;
  listing.leader = userId;
  db.bids.push({ listingId, userId, amount, at: Date.now() });
  return { status: 201, body: { listingId, currentBid: amount, leader: userId } };
}

function topUp(db, userId, amount) {
  const user = db.users[userId];
  if (!user) return { status: 404, body: { error: 'User not found' } };
  if (typeof amount !== 'number' || Number.isNaN(amount)) {
    return { status: 400, body: { error: 'Amount must be a number' } };
  }
  user.wallet += amount;
  return { status: 200, body: { wallet: user.wallet } };
}

function checkout(db, listingId, userId) {
  const listing = db.listings.find((l) => l.id === listingId);
  if (!listing) return { status: 404, body: { error: 'Listing not found' } };
  if (listing.leader !== userId) {
    return { status: 403, body: { error: 'Only the winning bidder can check out' } };
  }
  const user = db.users[userId];
  const total = listing.currentBid + listing.shipping;
  if (user.wallet < total) {
    return { status: 402, body: { error: 'Insufficient wallet balance' } };
  }
  user.wallet -= listing.currentBid;
  listing.status = 'sold';
  return { status: 200, body: { total, wallet: user.wallet } };
}

module.exports = { searchListings, placeBid, topUp, checkout };
