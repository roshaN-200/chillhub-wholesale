/**
 * Automated End-to-End Test Suite for ChillHub Wholesale Platform
 * Tests SQLite Database, REST API Endpoints, Orders, Tracking, and Admin Operations
 */
const http = require('http');
const server = require('./server');

const TEST_PORT = 3456;

function request(method, path, body = null) {
  return new Promise((resolve, reject) => {
    const opts = {
      hostname: '127.0.0.1',
      port: TEST_PORT,
      path,
      method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const req = http.request(opts, res => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          resolve({ status: res.statusCode, data: parsed });
        } catch (e) {
          resolve({ status: res.statusCode, text: data });
        }
      });
    });

    req.on('error', reject);
    if (body) {
      req.write(JSON.stringify(body));
    }
    req.end();
  });
}

async function runTests() {
  console.log('--- STARTING CHILLHUB E2E TEST SUITE ---');

  // Initialize DB and start test server
  const db = require('./db');
  await db.initDatabase();
  server.listen(TEST_PORT, '127.0.0.1');
  await new Promise(r => setTimeout(r, 600));

  let passed = 0;
  let total = 0;

  function assert(condition, name) {
    total++;
    if (condition) {
      console.log(`[PASS] ${name}`);
      passed++;
    } else {
      console.error(`[FAIL] ${name}`);
    }
  }

  try {
    // 1. Health check
    const health = await request('GET', '/api/health');
    assert(health.status === 200 && health.data.database.includes('SQLite'), 'GET /api/health connected to SQLite');

    // 2. Products catalog
    const prods = await request('GET', '/api/products');
    assert(prods.status === 200 && prods.data.count >= 18, `GET /api/products returns ${prods.data.count} SKUs`);

    // 3. Category filter
    const juiceProds = await request('GET', '/api/products?cat=juice');
    assert(juiceProds.status === 200 && juiceProds.data.products.every(p => p.cat === 'juice'), 'GET /api/products?cat=juice filters properly');

    // 4. Branches
    const branches = await request('GET', '/api/branches');
    assert(branches.status === 200 && branches.data.count === 5, 'GET /api/branches returns all 5 Pathanamthitta taluk hubs');

    // 5. Create Order
    const newOrder = await request('POST', '/api/orders', {
      branchId: 'thiruvalla',
      shopName: 'Central Cool Bar & Cafe',
      contactPerson: 'Sabu Thomas',
      phone: '9447012345',
      address: 'Near Pushpagiri Hospital, MC Road, Thiruvalla',
      deliverySlot: 'morning',
      paymentMethod: 'cod',
      notes: 'Deliver early before 7 AM',
      items: [
        { id: 'cola-250', qty: 10 },
        { id: 'orange-600', qty: 15 },
        { id: 'mango-200', qty: 5 }
      ]
    });
    assert(newOrder.status === 201 && newOrder.data.success && newOrder.data.order.id.startsWith('CH-THI-'), `POST /api/orders created Order ID: ${newOrder.data.order?.id}`);

    const createdOrderId = newOrder.data.order.id;

    // 6. Track Order
    const track = await request('GET', `/api/orders/${createdOrderId}`);
    assert(track.status === 200 && track.data.order.totalCases === 30 && track.data.order.timeline.length === 5, 'GET /api/orders/:id retrieves order items & 5-stage timeline');

    // 7. Update Status (PATCH)
    const patchStatus = await request('PATCH', `/api/orders/${createdOrderId}/status`, {
      status: 'out_for_delivery'
    });
    assert(patchStatus.status === 200 && patchStatus.data.status === 'out_for_delivery', 'PATCH /api/orders/:id/status updates order to out_for_delivery');

    // Verify timeline updated
    const trackAfter = await request('GET', `/api/orders/${createdOrderId}`);
    assert(trackAfter.data.order.status === 'out_for_delivery', 'Order status verified in database tracking');

    // 8. Dealer Application
    const dealer = await request('POST', '/api/dealers', {
      name: 'P. V. George',
      shopName: 'St. Marys Bakers',
      phone: '9447112233',
      branchId: 'adoor',
      type: 'visi_cooler_request',
      message: 'Need single door visi-cooler for bus stand shop.'
    });
    assert(dealer.status === 201 && dealer.data.success, 'POST /api/dealers saves cooler request');

    // 8b. List Orders with full customer & item details
    const listOrders = await request('GET', '/api/orders');
    const matchedOrder = listOrders.data.orders.find(o => o.id === createdOrderId);
    assert(listOrders.status === 200 && matchedOrder && Array.isArray(matchedOrder.items) && matchedOrder.items.length === 3, 'GET /api/orders returns full customer fields & ordered items array');

    // 8c. Create & list Event Quote
    const quotePost = await request('POST', '/api/quote', {
      eventType: 'wedding',
      guestCount: 400,
      casesEstimated: 50,
      deliveryDate: '2026-12-20',
      branchId: 'pathanamthitta',
      contactPerson: 'Mathew Thomas',
      phone: '9447998877'
    });
    assert(quotePost.status === 200 && quotePost.data.success, 'POST /api/quote saves event bulk quotation');

    const quoteList = await request('GET', '/api/quotes');
    assert(quoteList.status === 200 && Array.isArray(quoteList.data.quotes) && quoteList.data.quotes.length >= 1, 'GET /api/quotes retrieves customer event quotes');

    // 9. Admin Metrics
    const metrics = await request('GET', '/api/admin/metrics');
    assert(metrics.status === 200 && metrics.data.metrics.totalOrders >= 3, `GET /api/admin/metrics calculates live orders (${metrics.data.metrics.totalOrders}) and revenue (₹${metrics.data.metrics.totalRevenue})`);

    // 10. Static page & sub-page loads
    const page = await request('GET', '/');
    assert(page.status === 200 && page.text.includes('ChillHub Wholesale'), 'GET / serves frontend index.html');

    const subPages = [
      { path: '/catalog.html', marker: 'Cold Soft Drinks Wholesale Catalog' },
      { path: '/cart.html', marker: 'Wholesale Order Cart' },
      { path: '/track.html', marker: 'Live Wholesale Order Tracking' },
      { path: '/pricing.html', marker: 'Wholesale Pricing &amp; Margin Calculator' },
      { path: '/routes.html', marker: 'Pathanamthitta Delivery Routes' },
      { path: '/dealership.html', marker: 'Free Visi-Coolers' },
      { path: '/admin.html', marker: 'Customer Data &amp; Order Operations Portal' },
      { path: '/cart', marker: 'Wholesale Order Cart' },
      { path: '/track', marker: 'Live Wholesale Order Tracking' }
    ];

    for (const sp of subPages) {
      const res = await request('GET', sp.path);
      assert(res.status === 200 && res.text && res.text.includes(sp.marker), `GET ${sp.path} serves dedicated sub-page`);
    }

    console.log(`\n========================================`);
    console.log(`TEST RESULTS: ${passed} / ${total} PASSED`);
    console.log(`========================================\n`);

    process.exit(passed === total ? 0 : 1);
  } catch (err) {
    console.error('Test error:', err);
    process.exit(1);
  }
}

runTests();
