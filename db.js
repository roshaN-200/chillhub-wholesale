/**
 * ChillHub Wholesale — SQLite Database Engine
 * Persistent Relational Storage with Auto-Migration and Seeding
 */
const path = require('path');
const fs = require('fs');
const sqlite3 = require('sqlite3').verbose();

const DB_DIR = path.join(__dirname, 'data');
if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

const DB_PATH = path.join(DB_DIR, 'chillhub.db');
let dbInstance = null;

function getDb() {
  if (!dbInstance) {
    dbInstance = new sqlite3.Database(DB_PATH, (err) => {
      if (err) {
        console.error('[DB] Failed to open SQLite database:', err);
      } else {
        console.log('[DB] Connected to SQLite database:', DB_PATH);
      }
    });

    // Optimize SQLite performance & concurrency
    dbInstance.run('PRAGMA journal_mode = WAL;');
    dbInstance.run('PRAGMA foreign_keys = ON;');
  }
  return dbInstance;
}

// Promise wrapper for db.all
function query(sql, params = []) {
  return new Promise((resolve, reject) => {
    getDb().all(sql, params, (err, rows) => {
      if (err) return reject(err);
      resolve(rows || []);
    });
  });
}

// Promise wrapper for db.get
function get(sql, params = []) {
  return new Promise((resolve, reject) => {
    getDb().get(sql, params, (err, row) => {
      if (err) return reject(err);
      resolve(row);
    });
  });
}

// Promise wrapper for db.run
function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    getDb().run(sql, params, function (err) {
      if (err) return reject(err);
      resolve({ lastID: this.lastID, changes: this.changes });
    });
  });
}

// Promise wrapper for db.exec
function exec(sql) {
  return new Promise((resolve, reject) => {
    getDb().exec(sql, (err) => {
      if (err) return reject(err);
      resolve();
    });
  });
}

// Initialize tables and seed initial data
async function initDatabase() {
  const schema = `
    CREATE TABLE IF NOT EXISTS branches (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      tagline TEXT,
      area TEXT,
      badge TEXT,
      address TEXT NOT NULL,
      phone TEXT NOT NULL,
      wa_number TEXT NOT NULL,
      hours TEXT,
      delivery_info TEXT,
      routes_json TEXT
    );

    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      cat TEXT NOT NULL,
      name TEXT NOT NULL,
      pack TEXT NOT NULL,
      price REAL NOT NULL,
      tag TEXT,
      stock TEXT DEFAULT 'In stock',
      image TEXT NOT NULL,
      desc TEXT
    );

    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      created_at TEXT NOT NULL,
      branch_id TEXT NOT NULL,
      branch_name TEXT NOT NULL,
      shop_name TEXT NOT NULL,
      contact_person TEXT NOT NULL,
      phone TEXT NOT NULL,
      address TEXT NOT NULL,
      delivery_slot TEXT NOT NULL,
      delivery_slot_label TEXT NOT NULL,
      payment_method TEXT NOT NULL,
      payment_method_label TEXT NOT NULL,
      status TEXT NOT NULL,
      status_label TEXT NOT NULL,
      van_info TEXT,
      total_cases INTEGER NOT NULL,
      subtotal REAL NOT NULL,
      discount_percent REAL DEFAULT 0,
      discount_amount REAL DEFAULT 0,
      grand_total REAL NOT NULL,
      notes TEXT
    );

    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id TEXT NOT NULL,
      product_id TEXT NOT NULL,
      product_name TEXT NOT NULL,
      pack TEXT,
      price REAL NOT NULL,
      qty INTEGER NOT NULL,
      total REAL NOT NULL,
      FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS order_timeline (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id TEXT NOT NULL,
      status TEXT NOT NULL,
      title TEXT NOT NULL,
      time TEXT,
      done INTEGER DEFAULT 0,
      step_order INTEGER NOT NULL,
      FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS dealers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      created_at TEXT NOT NULL,
      name TEXT NOT NULL,
      shop_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      branch_id TEXT NOT NULL,
      type TEXT NOT NULL,
      message TEXT,
      status TEXT DEFAULT 'pending'
    );

    CREATE TABLE IF NOT EXISTS quotes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      created_at TEXT NOT NULL,
      event_type TEXT NOT NULL,
      guest_count INTEGER NOT NULL,
      cases_estimated INTEGER NOT NULL,
      delivery_date TEXT,
      branch_id TEXT NOT NULL,
      contact_person TEXT NOT NULL,
      phone TEXT NOT NULL,
      estimated_total REAL NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_orders_phone ON orders(phone);
    CREATE INDEX IF NOT EXISTS idx_orders_branch ON orders(branch_id);
    CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
    CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);
    CREATE INDEX IF NOT EXISTS idx_order_timeline_order ON order_timeline(order_id);
  `;

  await exec(schema);
  console.log('[DB] Relational Schema verified.');

  // Seed Branches if empty
  const branchCount = await get('SELECT COUNT(*) as count FROM branches');
  if (branchCount && branchCount.count === 0) {
    const branchesFile = path.join(DB_DIR, 'branches.json');
    if (fs.existsSync(branchesFile)) {
      const branchesData = JSON.parse(fs.readFileSync(branchesFile, 'utf8'));
      for (const b of branchesData) {
        await run(`
          INSERT INTO branches (id, name, tagline, area, badge, address, phone, wa_number, hours, delivery_info, routes_json)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [b.id, b.name, b.tagline, b.area, b.badge, b.address, b.phone, b.waNumber, b.hours, b.deliveryInfo, JSON.stringify(b.routes || [])]);
      }
      console.log(`[DB] Seeded ${branchesData.length} distribution branches.`);
    }
  }

  // Seed Products if empty
  const prodCount = await get('SELECT COUNT(*) as count FROM products');
  if (prodCount && prodCount.count === 0) {
    const productsFile = path.join(DB_DIR, 'products.json');
    if (fs.existsSync(productsFile)) {
      const productsData = JSON.parse(fs.readFileSync(productsFile, 'utf8'));
      for (const p of productsData) {
        await run(`
          INSERT INTO products (id, cat, name, pack, price, tag, stock, image, desc)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [p.id, p.cat, p.name, p.pack, p.price, p.tag || '', p.stock || 'In stock', p.image, p.desc || '']);
      }
      console.log(`[DB] Seeded ${productsData.length} soft drink products.`);
    }
  }

  // Seed Orders if empty
  const orderCount = await get('SELECT COUNT(*) as count FROM orders');
  if (orderCount && orderCount.count === 0) {
    const ordersFile = path.join(DB_DIR, 'orders.json');
    if (fs.existsSync(ordersFile)) {
      const ordersData = JSON.parse(fs.readFileSync(ordersFile, 'utf8'));
      for (const o of ordersData) {
        await run(`
          INSERT INTO orders (id, created_at, branch_id, branch_name, shop_name, contact_person, phone, address,
            delivery_slot, delivery_slot_label, payment_method, payment_method_label, status, status_label, van_info,
            total_cases, subtotal, discount_percent, discount_amount, grand_total, notes)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [
          o.id,
          o.createdAt || new Date().toISOString(),
          o.branchId,
          o.branchName,
          o.shopName,
          o.contactPerson,
          o.phone,
          o.address,
          o.deliverySlot,
          o.deliverySlotLabel || 'Morning Route',
          o.paymentMethod,
          o.paymentMethodLabel || 'Cash on Route Delivery',
          o.status,
          o.statusLabel || o.status,
          o.vanInfo || 'Kerala Fleet Van KL-03',
          o.totalCases || 0,
          o.subtotal || 0,
          o.discountPercent || 0,
          o.discountAmount || 0,
          o.grandTotal || 0,
          o.notes || ''
        ]);

        // Insert Order Items
        if (Array.isArray(o.items)) {
          for (const item of o.items) {
            await run(`
              INSERT INTO order_items (order_id, product_id, product_name, pack, price, qty, total)
              VALUES (?, ?, ?, ?, ?, ?, ?)
            `, [o.id, item.id, item.name, item.pack || '', item.price, item.qty, item.total]);
          }
        }

        // Insert Order Timeline
        if (Array.isArray(o.timeline)) {
          for (let i = 0; i < o.timeline.length; i++) {
            const step = o.timeline[i];
            await run(`
              INSERT INTO order_timeline (order_id, status, title, time, done, step_order)
              VALUES (?, ?, ?, ?, ?, ?)
            `, [o.id, step.status, step.title, step.time || null, step.done ? 1 : 0, i]);
          }
        }
      }
      console.log(`[DB] Seeded ${ordersData.length} initial wholesale orders with items and timeline.`);
    }
  }

  // Seed sample dealers inquiry if empty
  const dealerCount = await get('SELECT COUNT(*) as count FROM dealers');
  if (dealerCount && dealerCount.count === 0) {
    await run(`
      INSERT INTO dealers (created_at, name, shop_name, phone, branch_id, type, message, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      new Date(Date.now() - 86400000).toISOString(),
      'K. R. Mohanan',
      'Highland Bakers & Tea Stall',
      '9447551234',
      'pathanamthitta',
      'visi_cooler_request',
      'Requesting double-door visi cooler for college road bakery. Average daily sale 40+ bottles.',
      'approved'
    ]);
  }
}

module.exports = {
  getDb,
  query,
  get,
  run,
  exec,
  initDatabase,
  DB_PATH
};
