/**
 * ChillHub Wholesale — Node.js & SQLite REST API Server
 * Complete Enterprise Beverage Distribution Backend
 * Pathanamthitta District, Kerala
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');
const db = require('./db');

const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0';

// MIME Types Map
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8'
};

// Response Helpers
function sendJson(res, statusCode, data) {
  const jsonStr = JSON.stringify(data);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Cache-Control': 'no-cache, no-store, must-revalidate'
  });
  res.end(jsonStr);
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 2 * 1024 * 1024) { // 2MB limit
        reject(new Error('Payload Too Large'));
      }
    });
    req.on('end', () => {
      if (!body.trim()) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch (err) {
        reject(new Error('Invalid JSON Body'));
      }
    });
    req.on('error', reject);
  });
}

// Serve Static Files
function serveStatic(req, res, pathname) {
  let safePath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  safePath = path.normalize(safePath).replace(/^(\.\.[\/\\])+/, '');
  const filePath = path.join(__dirname, safePath);

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      if (!path.extname(pathname)) {
        const htmlCandidate = pathname.replace(/\/+$/, '') + '.html';
        const htmlFullPath = path.join(__dirname, htmlCandidate.replace(/^\/+/, ''));
        if (fs.existsSync(htmlFullPath) && fs.statSync(htmlFullPath).isFile()) {
          return serveStatic(req, res, htmlCandidate);
        }
        return serveStatic(req, res, '/index.html');
      }
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('404 Not Found - ChillHub Wholesale');
    }

    const ext = path.extname(filePath).toLowerCase();
    const mime = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, {
      'Content-Type': mime,
      'Content-Length': stats.size,
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600'
    });

    const stream = fs.createReadStream(filePath);
    stream.pipe(res);
  });
}

// Main HTTP Request Handler
const server = http.createServer(async (req, res) => {
  // Handle CORS Pre-flight
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Max-Age': '86400'
    });
    return res.end();
  }

  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const method = req.method;

  try {
    // 1. Health check
    if (pathname === '/api/health' && method === 'GET') {
      return sendJson(res, 200, {
        status: 'online',
        service: 'ChillHub Wholesale API',
        database: 'SQLite 3 (WAL Mode)',
        timestamp: new Date().toISOString()
      });
    }

    // 2. GET /api/products (with category & search filters)
    if (pathname === '/api/products' && method === 'GET') {
      const { cat, search } = parsedUrl.query;
      let sql = 'SELECT * FROM products WHERE 1=1';
      const params = [];

      if (cat && cat !== 'all') {
        sql += ' AND cat = ?';
        params.push(cat);
      }

      if (search && search.trim()) {
        const q = `%${search.trim()}%`;
        sql += ' AND (name LIKE ? OR pack LIKE ? OR desc LIKE ? OR tag LIKE ?)';
        params.push(q, q, q, q);
      }

      sql += ' ORDER BY price ASC';
      const products = await db.query(sql, params);
      return sendJson(res, 200, { count: products.length, products });
    }

    // 3. GET /api/branches
    if (pathname === '/api/branches' && method === 'GET') {
      const rows = await db.query('SELECT * FROM branches');
      const branches = rows.map(b => ({
        id: b.id,
        name: b.name,
        tagline: b.tagline,
        area: b.area,
        badge: b.badge,
        address: b.address,
        phone: b.phone,
        waNumber: b.wa_number,
        hours: b.hours,
        deliveryInfo: b.delivery_info,
        routes: JSON.parse(b.routes_json || '[]')
      }));
      return sendJson(res, 200, { count: branches.length, branches });
    }

    // 4. POST /api/orders (Create Order & Route Dispatch)
    if (pathname === '/api/orders' && method === 'POST') {
      const body = await parseBody(req);
      const {
        branchId = 'pathanamthitta',
        shopName,
        contactPerson,
        phone,
        address,
        deliverySlot = 'morning',
        paymentMethod = 'cod',
        notes = '',
        items = []
      } = body;

      if (!shopName || !contactPerson || !phone || !address) {
        return sendJson(res, 400, { error: 'Missing required fields: shopName, contactPerson, phone, and address are required.' });
      }

      if (!Array.isArray(items) || items.length === 0) {
        return sendJson(res, 400, { error: 'Your order list is empty. Please add items.' });
      }

      // Fetch branch info
      const branch = await db.get('SELECT * FROM branches WHERE id = ?', [branchId]) ||
                     await db.get('SELECT * FROM branches WHERE id = "pathanamthitta"');

      // Fetch products to verify pricing & calculate totals
      const productIds = items.map(it => it.id);
      const placeholders = productIds.map(() => '?').join(',');
      const dbProducts = await db.query(`SELECT * FROM products WHERE id IN (${placeholders})`, productIds);
      const prodMap = new Map(dbProducts.map(p => [p.id, p]));

      let subtotal = 0;
      let totalCases = 0;
      const verifiedItems = [];

      for (const item of items) {
        const prod = prodMap.get(item.id);
        if (!prod) continue;
        const qty = Math.max(1, Math.floor(item.qty || 1));
        const itemTotal = prod.price * qty;
        subtotal += itemTotal;
        totalCases += qty;
        verifiedItems.push({
          id: prod.id,
          name: prod.name,
          pack: prod.pack,
          price: prod.price,
          qty,
          total: itemTotal
        });
      }

      if (verifiedItems.length === 0) {
        return sendJson(res, 400, { error: 'No valid products found in order.' });
      }

      // Volume Tier Discount Logic
      let discountPercent = 0;
      if (totalCases >= 100) {
        discountPercent = 5; // Tier 3: 5% Event/Sub-dealer discount
      } else if (totalCases >= 25) {
        discountPercent = 3; // Tier 2: 3% Bulk buyer discount
      }

      const discountAmount = Math.round(subtotal * (discountPercent / 100));
      const grandTotal = subtotal - discountAmount;

      // Generate Order ID: CH-[BRANCH_PREFIX]-[4_DIGITS]
      const branchPrefix = branch.id.slice(0, 3).toUpperCase();
      const randDigits = Math.floor(1000 + Math.random() * 9000);
      const orderId = `CH-${branchPrefix}-${randDigits}`;

      const now = new Date().toISOString();
      const slotLabel = deliverySlot === 'morning'
        ? 'Morning Route (6:30 AM – 9:00 AM)'
        : 'Afternoon Express (1:30 PM – 4:00 PM)';

      const paymentLabel = paymentMethod === 'cod'
        ? 'Cash on Route Delivery'
        : (paymentMethod === 'upi' ? 'UPI on Unloading' : 'Weekly Store Credit');

      const vanReg = `KL-03-${Math.floor(2000 + Math.random() * 7000)}`;
      const vanInfo = `Kerala Fleet Van #${vanReg} (Assigned Driver: ${branch.name} Route Depot)`;

      // Insert into orders table
      await db.run(`
        INSERT INTO orders (
          id, created_at, branch_id, branch_name, shop_name, contact_person, phone, address,
          delivery_slot, delivery_slot_label, payment_method, payment_method_label, status,
          status_label, van_info, total_cases, subtotal, discount_percent, discount_amount,
          grand_total, notes
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `, [
        orderId, now, branch.id, branch.name, shopName.trim(), contactPerson.trim(),
        phone.trim(), address.trim(), deliverySlot, slotLabel, paymentMethod, paymentLabel,
        'confirmed', 'Confirmed & Route Slotted', vanInfo, totalCases, subtotal,
        discountPercent, discountAmount, grandTotal, notes.trim()
      ]);

      // Insert items
      for (const it of verifiedItems) {
        await db.run(`
          INSERT INTO order_items (order_id, product_id, product_name, pack, price, qty, total)
          VALUES (?, ?, ?, ?, ?, ?, ?)
        `, [orderId, it.id, it.name, it.pack, it.price, it.qty, it.total]);
      }

      // Insert timeline
      const timelineSteps = [
        { status: 'placed', title: 'Order Placed', time: now, done: 1 },
        { status: 'confirmed', title: 'Route Confirmed', time: now, done: 1 },
        { status: 'packed', title: 'Chilled & Crated', time: null, done: 0 },
        { status: 'out_for_delivery', title: 'Out on Route Van', time: null, done: 0 },
        { status: 'delivered', title: 'Delivered to Shop', time: null, done: 0 }
      ];

      for (let i = 0; i < timelineSteps.length; i++) {
        const step = timelineSteps[i];
        await db.run(`
          INSERT INTO order_timeline (order_id, status, title, time, done, step_order)
          VALUES (?, ?, ?, ?, ?, ?)
        `, [orderId, step.status, step.title, step.time, step.done, i]);
      }

      const orderResponse = {
        id: orderId,
        createdAt: now,
        branchId: branch.id,
        branchName: branch.name,
        shopName: shopName.trim(),
        contactPerson: contactPerson.trim(),
        phone: phone.trim(),
        address: address.trim(),
        deliverySlot,
        deliverySlotLabel: slotLabel,
        paymentMethod,
        paymentMethodLabel: paymentLabel,
        status: 'confirmed',
        statusLabel: 'Confirmed & Route Slotted',
        vanInfo,
        totalCases,
        subtotal,
        discountPercent,
        discountAmount,
        grandTotal,
        notes: notes.trim(),
        items: verifiedItems,
        timeline: timelineSteps
      };

      console.log(`[ORDER] Created ${orderId} for "${shopName}" - Total: ₹${grandTotal} (${totalCases} cases)`);
      return sendJson(res, 201, { success: true, order: orderResponse });
    }

    // 5. GET /api/orders (List all orders with optional filter)
    if (pathname === '/api/orders' && method === 'GET') {
      const { phone, branchId, status, limit = 50 } = parsedUrl.query;
      let sql = 'SELECT * FROM orders WHERE 1=1';
      const params = [];

      if (phone) {
        sql += ' AND phone LIKE ?';
        params.push(`%${phone.trim()}%`);
      }
      if (branchId) {
        sql += ' AND branch_id = ?';
        params.push(branchId);
      }
      if (status) {
        sql += ' AND status = ?';
        params.push(status);
      }

      sql += ' ORDER BY created_at DESC LIMIT ?';
      params.push(Math.min(100, Math.max(1, parseInt(limit, 10))));

      const orders = await db.query(sql, params);
      if (orders.length > 0) {
        const orderIds = orders.map(o => o.id);
        const placeholders = orderIds.map(() => '?').join(',');
        const allItems = await db.query(`SELECT * FROM order_items WHERE order_id IN (${placeholders})`, orderIds);
        const allTimeline = await db.query(`SELECT * FROM order_timeline WHERE order_id IN (${placeholders}) ORDER BY step_order ASC`, orderIds);

        const itemsByOrder = new Map();
        for (const it of allItems) {
          if (!itemsByOrder.has(it.order_id)) itemsByOrder.set(it.order_id, []);
          itemsByOrder.get(it.order_id).push({
            id: it.product_id,
            name: it.product_name,
            pack: it.pack,
            price: it.price,
            qty: it.qty,
            total: it.total
          });
        }

        const timelineByOrder = new Map();
        for (const tl of allTimeline) {
          if (!timelineByOrder.has(tl.order_id)) timelineByOrder.set(tl.order_id, []);
          timelineByOrder.get(tl.order_id).push({
            status: tl.status,
            title: tl.title,
            time: tl.time,
            done: Boolean(tl.done)
          });
        }

        for (const o of orders) {
          o.items = itemsByOrder.get(o.id) || [];
          o.timeline = timelineByOrder.get(o.id) || [];
        }
      }

      return sendJson(res, 200, { count: orders.length, orders });
    }

    // 6. GET /api/orders/:id (Detailed order tracking lookup)
    const orderIdMatch = pathname.match(/^\/api\/orders\/([A-Za-z0-9\-]+)$/);
    if (orderIdMatch && method === 'GET') {
      const targetQuery = orderIdMatch[1].trim();

      // Check by ID or Phone
      let order = await db.get('SELECT * FROM orders WHERE UPPER(id) = ?', [targetQuery.toUpperCase()]);
      if (!order) {
        order = await db.get('SELECT * FROM orders WHERE phone LIKE ? ORDER BY created_at DESC LIMIT 1', [`%${targetQuery}%`]);
      }

      if (!order) {
        return sendJson(res, 404, { error: `No wholesale order found matching "${targetQuery}".` });
      }

      const items = await db.query('SELECT * FROM order_items WHERE order_id = ?', [order.id]);
      const timeline = await db.query('SELECT * FROM order_timeline WHERE order_id = ? ORDER BY step_order ASC', [order.id]);

      return sendJson(res, 200, {
        success: true,
        order: {
          id: order.id,
          createdAt: order.created_at,
          branchId: order.branch_id,
          branchName: order.branch_name,
          shopName: order.shop_name,
          contactPerson: order.contact_person,
          phone: order.phone,
          address: order.address,
          deliverySlot: order.delivery_slot,
          deliverySlotLabel: order.delivery_slot_label,
          paymentMethod: order.payment_method,
          paymentMethodLabel: order.payment_method_label,
          status: order.status,
          statusLabel: order.status_label,
          vanInfo: order.van_info,
          totalCases: order.total_cases,
          subtotal: order.subtotal,
          discountPercent: order.discount_percent,
          discountAmount: order.discount_amount,
          grandTotal: order.grand_total,
          notes: order.notes,
          items: items.map(it => ({
            id: it.product_id,
            name: it.product_name,
            pack: it.pack,
            price: it.price,
            qty: it.qty,
            total: it.total
          })),
          timeline: timeline.map(tl => ({
            status: tl.status,
            title: tl.title,
            time: tl.time,
            done: Boolean(tl.done)
          }))
        }
      });
    }

    // 7. PATCH /api/orders/:id/status or /api/orders/:id (Distributor Operations Status Update)
    const patchStatusMatch = pathname.match(/^\/api\/orders\/([A-Za-z0-9\-]+)(?:\/status)?$/);
    if (patchStatusMatch && method === 'PATCH') {
      const orderId = patchStatusMatch[1].toUpperCase();
      const body = await parseBody(req);
      const { status } = body;

      const validStatuses = ['placed', 'confirmed', 'packed', 'out_for_delivery', 'delivered', 'cancelled'];
      if (!validStatuses.includes(status)) {
        return sendJson(res, 400, { error: `Invalid status. Allowed values: ${validStatuses.join(', ')}` });
      }

      const order = await db.get('SELECT * FROM orders WHERE UPPER(id) = ?', [orderId]);
      if (!order) {
        return sendJson(res, 404, { error: `Order "${orderId}" not found.` });
      }

      const statusLabels = {
        placed: 'Order Received',
        confirmed: 'Confirmed & Route Slotted',
        packed: 'Chilled & Crated in Warehouse',
        out_for_delivery: 'Out on Route Van',
        delivered: 'Delivered & Accepted by Store',
        cancelled: 'Cancelled / Returned'
      };

      const now = new Date().toISOString();
      await db.run('UPDATE orders SET status = ?, status_label = ? WHERE id = ?', [status, statusLabels[status], order.id]);

      // Update timeline flags accordingly
      const orderSequence = ['placed', 'confirmed', 'packed', 'out_for_delivery', 'delivered'];
      const targetIdx = orderSequence.indexOf(status);

      if (targetIdx !== -1) {
        for (let i = 0; i < orderSequence.length; i++) {
          const st = orderSequence[i];
          if (i <= targetIdx) {
            await db.run('UPDATE order_timeline SET done = 1, time = COALESCE(time, ?) WHERE order_id = ? AND status = ?', [now, order.id, st]);
          } else {
            await db.run('UPDATE order_timeline SET done = 0, time = NULL WHERE order_id = ? AND status = ?', [order.id, st]);
          }
        }
      }

      console.log(`[STATUS] Order ${order.id} status updated to: ${status}`);
      return sendJson(res, 200, { success: true, id: order.id, status, statusLabel: statusLabels[status] });
    }

    // 8. POST /api/dealers (Dealership & Visi-Cooler Applications)
    if (pathname === '/api/dealers' && method === 'POST') {
      const body = await parseBody(req);
      const { name, shopName, phone, branchId = 'pathanamthitta', type = 'visi_cooler_request', message = '' } = body;

      if (!name || !shopName || !phone) {
        return sendJson(res, 400, { error: 'Name, shopName, and phone are required.' });
      }

      const now = new Date().toISOString();
      const result = await db.run(`
        INSERT INTO dealers (created_at, name, shop_name, phone, branch_id, type, message, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')
      `, [now, name.trim(), shopName.trim(), phone.trim(), branchId, type, message.trim()]);

      return sendJson(res, 201, { success: true, id: result.lastID, message: 'Dealership inquiry recorded successfully.' });
    }

    // 9. GET /api/dealers (List inquiries for Admin Portal)
    if (pathname === '/api/dealers' && method === 'GET') {
      const dealers = await db.query('SELECT * FROM dealers ORDER BY created_at DESC');
      return sendJson(res, 200, { count: dealers.length, dealers });
    }

    // 10. POST /api/quote (Event & Party Bulk Quotations)
    if (pathname === '/api/quote' && method === 'POST') {
      const body = await parseBody(req);
      const {
        eventType = 'wedding',
        guestCount = 200,
        casesEstimated = 25,
        deliveryDate = '',
        branchId = 'pathanamthitta',
        contactPerson = '',
        phone = ''
      } = body;

      // Estimate rate: avg ₹680/case with bulk discount
      const ratePerCase = casesEstimated >= 50 ? 640 : (casesEstimated >= 25 ? 660 : 690);
      const estimatedTotal = casesEstimated * ratePerCase;

      const now = new Date().toISOString();
      const result = await db.run(`
        INSERT INTO quotes (created_at, event_type, guest_count, cases_estimated, delivery_date, branch_id, contact_person, phone, estimated_total)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `, [now, eventType, guestCount, casesEstimated, deliveryDate, branchId, contactPerson, phone, estimatedTotal]);

      return sendJson(res, 200, {
        success: true,
        id: result.lastID,
        ratePerCase,
        estimatedTotal,
        message: 'Party quotation created.'
      });
    }

    // 10b. GET /api/quotes (List all customer Event & Bulk Quotes)
    if (pathname === '/api/quotes' && method === 'GET') {
      const quotes = await db.query('SELECT * FROM quotes ORDER BY created_at DESC');
      return sendJson(res, 200, { count: quotes.length, quotes });
    }

    // 11. GET /api/admin/metrics (Live Fleet & Business Analytics)
    if (pathname === '/api/admin/metrics' && method === 'GET') {
      const totalOrdersRow = await db.get('SELECT COUNT(*) as count FROM orders');
      const totalCasesRow = await db.get('SELECT COALESCE(SUM(total_cases), 0) as total FROM orders');
      const activeDispatchesRow = await db.get('SELECT COUNT(*) as count FROM orders WHERE status IN ("confirmed", "packed", "out_for_delivery")');
      const totalRevenueRow = await db.get('SELECT COALESCE(SUM(grand_total), 0) as total FROM orders');
      const dealerCountRow = await db.get('SELECT COUNT(*) as count FROM dealers');
      const quotesCountRow = await db.get('SELECT COUNT(*) as count FROM quotes');
      const topProducts = await db.query(`
        SELECT product_name, SUM(qty) as total_cases, SUM(total) as total_value
        FROM order_items
        GROUP BY product_name
        ORDER BY total_cases DESC
        LIMIT 5
      `);

      return sendJson(res, 200, {
        success: true,
        metrics: {
          totalOrders: totalOrdersRow.count,
          totalCasesDispatched: totalCasesRow.total,
          activeDispatches: activeDispatchesRow.count,
          totalRevenue: totalRevenueRow.total,
          dealerApplications: dealerCountRow.count,
          quotesCount: quotesCountRow.count,
          topProducts
        }
      });
    }

    // Static Asset Serving
    return serveStatic(req, res, pathname);

  } catch (err) {
    console.error(`[SERVER ERROR] ${method} ${pathname}:`, err);
    return sendJson(res, 500, { error: 'Internal Server Error', details: err.message });
  }
});

// Start Server after Database Initialization
async function start() {
  try {
    await db.initDatabase();
    server.listen(PORT, HOST, () => {
      console.log(`====================================================`);
      console.log(`ChillHub Wholesale Platform running at:`);
      console.log(`http://localhost:${PORT}`);
      console.log(`Connected to SQLite Database: ${db.DB_PATH}`);
      console.log(`Ready for wholesale orders and live fleet dispatch.`);
      console.log(`====================================================`);
    });
  } catch (err) {
    console.error('Fatal initialization error:', err);
    process.exit(1);
  }
}

if (require.main === module) {
  start();
}

module.exports = server;
