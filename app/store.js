// In-memory data for the mock auction app. Test money only.
const now = () => Date.now();
const HOUR = 3600 * 1000;

function seed() {
  return {
    users: {
      ada: { id: 'ada', wallet: 50000 },
      bayo: { id: 'bayo', wallet: 20000 },
      seller1: { id: 'seller1', wallet: 0 },
    },
    listings: [
      { id: 1, title: 'Ankara Print Tote Bag', seller: 'seller1', startPrice: 5000, currentBid: 5000, minIncrement: 500, endsAt: now() + 2 * HOUR, status: 'live', shipping: 1500 },
      { id: 2, title: 'Vintage Wrist Watch', seller: 'seller1', startPrice: 15000, currentBid: 15000, minIncrement: 1000, endsAt: now() + 5 * HOUR, status: 'live', shipping: 2000 },
      { id: 3, title: 'Leather Loafers', seller: 'bayo', startPrice: 12000, currentBid: 12000, minIncrement: 1000, endsAt: now() - 1 * HOUR, status: 'ended', shipping: 2500 },
    ],
    bids: [],
  };
}

module.exports = { seed };
