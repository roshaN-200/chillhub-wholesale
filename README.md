# ChillHub Wholesale — Enterprise Beverage Distributor Platform
### Full-Stack B2B Wholesale Portal with SQLite Database & Real-Time Logistics
**Pathanamthitta District, Kerala**

A high-performance, enterprise-grade wholesale soft drinks platform built with **Node.js**, **SQLite 3 (WAL Mode)**, semantic **HTML5**, modern **CSS3 variables**, and vanilla **JavaScript**.

---

## 🌟 Key Upgrades & Features

### 1. 🗄️ Real SQLite Database Engine (`db.js` & `data/chillhub.db`)
- **Persistent Relational Storage:** Uses native SQLite 3 in WAL (Write-Ahead Logging) mode with foreign keys enabled.
- **Relational Tables:**
  - `branches` — 5 sub-district distribution depots (Pathanamthitta, Thiruvalla, Adoor, Ranni, Konni).
  - `products` — 24 real-time soft drink SKUs with packaging specs, case pricing, and stock status.
  - `orders` — Real wholesale orders with subtotal, volume tier discounts, grand total, and delivery slot.
  - `order_items` — Itemized case quantities and line totals.
  - `order_timeline` — 5-stage progress tracking (`placed`, `confirmed`, `packed`, `out_for_delivery`, `delivered`).
  - `dealers` — Commercial visi-cooler applications from local shops and bakeries.
  - `quotes` — Bulk party, wedding, and event estimates.
- **Auto-Migration & Seeding:** Automatically creates tables and seeds initial data on startup.

### 2. ⚡ Full-Featured REST API (`server.js`)
- `GET /api/health` — Database health & connection status.
- `GET /api/products` — Product catalog with category (`?cat=...`) and search (`?search=...`) filtering.
- `GET /api/branches` — Sub-district distribution hubs with route schedules.
- `POST /api/orders` — Create a wholesale order with transactional safety and automated volume tier discount calculation.
- `GET /api/orders` — List orders with filters (`?phone=...`, `?branchId=...`, `?status=...`).
- `GET /api/orders/:id` — Live order tracking lookup by Order ID or phone number.
- `PATCH /api/orders/:id/status` — Real-time order status updater (updates timeline and vehicle assignment).
- `POST /api/dealers` — Submit commercial visi-cooler application.
- `GET /api/dealers` — List dealer applications for the admin portal.
- `POST /api/quote` — Generate bulk event/party quote.
- `GET /api/admin/metrics` — Live analytics (turnover, order volume, active delivery vans).

### 3. 🎨 Airy, Luminous Frontend Redesign
- **Zero Congestion in Full-Screen:** Expanded `--container: 1400px` layout with generous spacing.
- **Strictly Soft Drinks:** Crisply photographed chilled sodas, cans on ice, sparkling fruit fizzes, energy boosters, and club mixers.
- **Interactive Town Bar:** Switch between Pathanamthitta Central, Thiruvalla, Adoor, Ranni, and Konni.
- **Retail Profit & Margin Calculator:** Dynamic slider calculating monthly retailer earnings and unlocking volume tiers.
- **Live Visual Order Tracking:** 5-stage progress stepper with animated progress bar, vehicle registration number, and driver contact.
- **Distributor Operations Portal:** Modal portal with live metric analytics, order status management, and incoming cooler applications.
- **Hybrid Offline Fallback:** Works smoothly whether started with `npm start` (SQLite REST API) or static Live Server.

---

## 🚀 How to Run

### Option 1: Full-Stack Mode with SQLite Database (Recommended)
```bash
# 1. Install dependencies
npm install

# 2. Start the server
npm start
# Server runs at http://localhost:3000
```

### Option 2: Run End-to-End Test Suite
```bash
node test-e2e.js
# Runs all 11 automated test cases across SQLite, API, orders, tracking, and admin
```

### Option 3: Static Live Server in VS Code
Right-click `index.html` and select **"Open with Live Server"**. The client automatically falls back to local storage if the Node.js backend is offline.

---

## 📁 Project Architecture

```
chillhub-wholesale/
├── data/
│   ├── chillhub.db          # SQLite 3 Database File
│   ├── branches.json        # Seed: 5 taluk distribution depots
│   ├── products.json        # Seed: 24 chilled soft drinks
│   └── orders.json          # Seed: initial route orders
├── db.js                    # SQLite database connector & auto-migration engine
├── server.js                # Node.js HTTP server & REST API
├── test-e2e.js              # Automated end-to-end test suite
├── index.html               # Semantic, accessible HTML5 layout
├── style.css                # Responsive, spacious full-screen CSS3
├── app.js                   # Client controller with API integration & fallback
├── package.json             # NPM scripts & dependencies
└── README.md                # Documentation & setup guide
```
