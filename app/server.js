const http = require('http');
const { seed } = require('./store');
const logic = require('./logic');

function createServer(db = seed()) {
  return http.createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const send = (r) => {
      res.writeHead(r.status, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(r.body));
    };
    let raw = '';
    req.on('data', (c) => (raw += c));
    req.on('end', () => {
      let body = {};
      try { body = raw ? JSON.parse(raw) : {}; } catch { return send({ status: 400, body: { error: 'Invalid JSON' } }); }
      const p = url.pathname;
      let m;
      if (req.method === 'GET' && p === '/api/listings') {
        return send({ status: 200, body: logic.searchListings(db.listings, url.searchParams.get('q')) });
      }
      if (req.method === 'GET' && (m = p.match(/^\/api\/listings\/(\d+)$/))) {
        const l = db.listings.find((x) => x.id === Number(m[1]));
        return send(l ? { status: 200, body: l } : { status: 404, body: { error: 'Listing not found' } });
      }
      if (req.method === 'POST' && (m = p.match(/^\/api\/listings\/(\d+)\/bids$/))) {
        return send(logic.placeBid(db, Number(m[1]), body.userId, body.amount));
      }
      if (req.method === 'POST' && p === '/api/wallet/topup') {
        return send(logic.topUp(db, body.userId, body.amount));
      }
      if (req.method === 'POST' && (m = p.match(/^\/api\/listings\/(\d+)\/checkout$/))) {
        return send(logic.checkout(db, Number(m[1]), body.userId));
      }
      send({ status: 404, body: { error: 'Not found' } });
    });
  });
}

if (require.main === module) {
  const port = process.env.PORT || 3000;
  createServer().listen(port, () => console.log(`GGG practice app on http://localhost:${port}`));
}

module.exports = { createServer };
