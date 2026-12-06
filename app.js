/**
 * ChillHub Wholesale — Modern Soft Drinks Distributor Portal
 * Complete Full-Stack Client with REST API Integration & Offline Fallback
 * Pathanamthitta District, Kerala
 */
(() => {
  'use strict';

  // --- SUB-DISTRICT LOGISTICS BRANCHES CONFIGURATION ---
  const BRANCHES = [
    {
      id: 'pathanamthitta',
      name: 'Pathanamthitta (Central Hub)',
      tagline: 'Central Warehouse & District Distribution Depot',
      area: 'Kozhencherry Taluk (District HQ)',
      badge: 'Main Depot',
      address: 'Ring Road, Near KSRTC & Private Bus Stand, Pathanamthitta, Kerala 689645',
      phone: '+91 94470 50905',
      waNumber: '919447050905',
      hours: 'Mon–Sat: 6:00 AM – 9:00 PM | Sun: 8:00 AM – 1:00 PM',
      deliveryInfo: 'Early morning van fleet departs 6:30 AM & 2:00 PM. Same-day in 25 km.',
      routes: [
        { place: 'Pathanamthitta Town & College Road', time: 'Same day (Twice daily)', badge: 'Express' },
        { place: 'Kumbazha, Omalloor & Mylapra', time: 'Same day (Morning & Noon)', badge: 'Daily' },
        { place: 'Kozhencherry & Maramon Market', time: 'Same day', badge: 'Daily' },
        { place: 'Elanthoor & Naranganam', time: 'Same day', badge: 'Daily' },
        { place: 'Pramadam & V-Kottayam', time: 'Daily morning', badge: 'Morning' },
        { place: 'Malayalapuzha Route', time: 'Daily afternoon', badge: 'Scheduled' },
        { place: 'Pandalam Border Link', time: 'Daily morning (7:00 AM)', badge: 'Morning' },
        { place: 'Sabarimala Pilgrimage Route', time: 'On request / Event bulk', badge: 'Custom' }
      ]
    },
    {
      id: 'thiruvalla',
      name: 'Thiruvalla Commercial Hub',
      tagline: 'MC Road Express Fleet & Cool Bar Distribution',
      area: 'Thiruvalla Taluk & Commercial Belt',
      badge: 'Commercial Hub',
      address: 'MC Road, Near Pushpagiri Junction, Thiruvalla, Kerala 689101',
      phone: '+91 94470 12345',
      waNumber: '919447012345',
      hours: 'Mon–Sat: 6:30 AM – 9:30 PM | Sun: 8:00 AM – 2:00 PM',
      deliveryInfo: 'Express 2-hr town delivery + 7:00 AM daily wholesale logistics fleet.',
      routes: [
        { place: 'Thiruvalla Town, Deepa Jct & Crossway', time: 'Express 2-hr / Daily 7:00 AM', badge: 'Express' },
        { place: 'Pushpagiri & Medical College Zone', time: 'Same day (Morning & Afternoon)', badge: 'Daily' },
        { place: 'Kuttoor & Podiyadi Bypass', time: 'Same day', badge: 'Daily' },
        { place: 'Muthoor & Manjadi Junction', time: 'Same day', badge: 'Daily' },
        { place: 'Kavumbhagom & Idinjillam', time: 'Same day', badge: 'Daily' },
        { place: 'Mallappally Taluk Link Road', time: 'Daily morning', badge: 'Morning' },
        { place: 'Changanassery Border', time: 'Daily afternoon', badge: 'Scheduled' },
        { place: 'Chengannur / Alappuzha Border', time: 'On request / Bulk loads', badge: 'Custom' }
      ]
    },
    {
      id: 'adoor',
      name: 'Adoor Central Depot',
      tagline: 'KP Road Transit Hub & Wholesale Market Supply',
      area: 'Adoor Taluk & Parakode Wholesale Zone',
      badge: 'Transit Hub',
      address: 'KP Road, Near Central Bypass & Stadium, Adoor, Kerala 691523',
      phone: '+91 94470 23456',
      waNumber: '919447023456',
      hours: 'Mon–Sat: 6:00 AM – 9:00 PM | Sun: 8:00 AM – 1:00 PM',
      deliveryInfo: '6:30 AM morning route van across MC Road & KP Road junctions.',
      routes: [
        { place: 'Adoor Town & Private Bus Stand', time: 'Twice daily (7:00 AM & 1:00 PM)', badge: 'Express' },
        { place: 'Parakode Wholesale Market', time: 'Daily 6:30 AM express', badge: 'Wholesale' },
        { place: 'Ezhamkulam & Enathu Bridge', time: 'Daily morning', badge: 'Daily' },
        { place: 'Pandalam Junction & Temple Road', time: 'Same day (Twice daily)', badge: 'Daily' },
        { place: 'Koodal & Pathanapuram Link', time: 'Daily scheduled', badge: 'Scheduled' },
        { place: 'Anandapally & Thuvayoor', time: 'Daily morning', badge: 'Daily' }
      ]
    },
    {
      id: 'ranni',
      name: 'Ranni Foothills Hub',
      tagline: 'Highland Logistics & Sabarimala Transit Point',
      area: 'Ranni Taluk & Sabarimala Corridor',
      badge: 'Foothills Hub',
      address: 'Punalur–Muvattupuzha Main Road, Ittichuvadu, Ranni, Kerala 689672',
      phone: '+91 94470 34567',
      waNumber: '919447034567',
      hours: 'Mon–Sat: 6:00 AM – 8:30 PM | Sun: 7:30 AM – 2:00 PM',
      deliveryInfo: 'High-clearance delivery fleet serving river banks & hill towns.',
      routes: [
        { place: 'Ranni Town, Ittichuvadu & Pazhavangadi', time: 'Same day (Morning & Afternoon)', badge: 'Express' },
        { place: 'Vadasserikkara & Chittar Junction', time: 'Daily morning fleet', badge: 'Daily' },
        { place: 'Perunad & Madamon Pilgrim Route', time: 'Same day / 24-hr festival supply', badge: 'Pilgrim' },
        { place: 'Ayiroor & Cherukolpuzha', time: 'Daily morning', badge: 'Daily' },
        { place: 'Seethathode & Angamoozhy', time: 'Scheduled 3 times weekly', badge: 'Highland' }
      ]
    },
    {
      id: 'konni',
      name: 'Konni Forest Valley Depot',
      tagline: 'Eco-Tourism Corridor & Town Route Logistics',
      area: 'Konni Taluk & Achenkovil Belt',
      badge: 'Valley Depot',
      address: 'Main Road, Near Elephant Junction & Bus Stand, Konni, Kerala 689691',
      phone: '+91 94470 45678',
      waNumber: '919447045678',
      hours: 'Mon–Sat: 6:30 AM – 8:30 PM | Sun: 8:00 AM – 1:00 PM',
      deliveryInfo: '7:00 AM morning van for tourist hubs, plantations & cool bars.',
      routes: [
        { place: 'Konni Town & Elephant Camp Road', time: 'Same day (Daily 7:00 AM)', badge: 'Express' },
        { place: 'Vettoor & Thannithode Route', time: 'Daily morning', badge: 'Daily' },
        { place: 'Eliyarackal & Attachakkal', time: 'Daily morning', badge: 'Daily' },
        { place: 'Kalanjoor & Koodal Border', time: 'Daily scheduled', badge: 'Scheduled' },
        { place: 'Achenkovil Valley Belt', time: 'On request / Weekly 2 routes', badge: 'Custom' }
      ]
    }
  ];

  // --- SEEDED SOFT DRINKS CATALOG (VERIFIED CHILLED DRINK MEDIA) ---
  const DEFAULT_PRODUCTS = [
    {
      id: 'cola-250',
      cat: 'soft',
      name: 'Cola Glass Bottle (Chilled)',
      pack: '250 ml × 24 bottles',
      price: 360,
      tag: 'Best seller',
      stock: 'In stock',
      image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=600&q=80',
      desc: 'Classic chilled cola in returnable glass bottles. The undisputed favorite for bakeries, tea stalls, and weddings.'
    },
    {
      id: 'cola-600',
      cat: 'soft',
      name: 'Cola PET Chilled Pack',
      pack: '600 ml × 24 bottles',
      price: 820,
      tag: 'Popular',
      stock: 'In stock',
      image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=600&q=80',
      desc: '600 ml on-the-go PET bottles. Heavy seller for grocery stores, supermarkets, and bakery coolers.'
    },
    {
      id: 'cola-2l',
      cat: 'soft',
      name: 'Cola Family Pack PET',
      pack: '2.25 L × 9 bottles',
      price: 760,
      tag: 'Hot',
      stock: 'In stock',
      image: 'https://images.unsplash.com/photo-1567103472667-6898f3a79cf2?auto=format&fit=crop&w=600&q=80',
      desc: 'Large family celebration bottles. Essential stock for weekend dinner rushes, hotels, and caterers.'
    },
    {
      id: 'orange-600',
      cat: 'soft',
      name: 'Orange Fizz Sparkling PET',
      pack: '600 ml × 24 bottles',
      price: 800,
      tag: 'Fast moving',
      stock: 'In stock',
      image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80',
      desc: 'Vibrant tangy orange carbonated drink with rich fruit punch notes. High demand among kids & youth.'
    },
    {
      id: 'lime-750',
      cat: 'soft',
      name: 'Clear Lemon-Lime Sparkling',
      pack: '750 ml × 24 bottles',
      price: 900,
      tag: 'Summer special',
      stock: 'In stock',
      image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80',
      desc: 'Crisp, crystal clear sparkling lemon-lime thirst quencher. Ideal mixer for cool bars and hotel lounges.'
    },
    {
      id: 'can-300',
      cat: 'soft',
      name: 'Assorted Soft Drink Cans',
      pack: '300 ml × 24 sleek cans',
      price: 840,
      tag: 'Chilled ready',
      stock: 'In stock',
      image: 'https://images.unsplash.com/photo-1581636625402-29b2a704ef13?auto=format&fit=crop&w=600&q=80',
      desc: 'Assorted pack: Cola, Orange, Lemon & Clear Lime. Elegant cans for cafes, drive-ins, and party chillers.'
    },
    {
      id: 'mango-200',
      cat: 'juice',
      name: 'Mango Sparkling Fruit Fizz (Chilled)',
      pack: '200 ml × 30 cans/packs',
      price: 480,
      tag: 'Best seller',
      stock: 'In stock',
      image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80',
      desc: 'Sparkling mango fruit soda chilled on crushed ice. Top-selling item in school zones, petty shops, and bakery chillers.'
    },
    {
      id: 'mango-1l',
      cat: 'juice',
      name: 'Mango Fizz Sparkling Jumbo PET',
      pack: '1.2 L × 12 bottles',
      price: 780,
      tag: 'Value pack',
      stock: 'In stock',
      image: 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?auto=format&fit=crop&w=600&q=80',
      desc: '1.2 litre sparkling mango soft drink bottles. High margin mover for family dine-ins, restaurants, and catering events.'
    },
    {
      id: 'guava-1l',
      cat: 'juice',
      name: 'Pink Guava Sparkling Soda Bottle',
      pack: '1 L × 12 bottles',
      price: 1260,
      tag: 'Premium',
      stock: 'In stock',
      image: 'https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?auto=format&fit=crop&w=600&q=80',
      desc: 'Real sparkling pink guava fruit soda with crisp carbonated effervescence. High recurring orders from cool bars & cafes.'
    },
    {
      id: 'mixed-200',
      cat: 'juice',
      name: 'Tropical Fruit Fizz Cans (Chilled)',
      pack: '250 ml × 30 cans',
      price: 540,
      tag: 'Kids favorite',
      stock: 'In stock',
      image: 'https://images.unsplash.com/photo-1581636625402-29b2a704ef13?auto=format&fit=crop&w=600&q=80',
      desc: 'Effervescent tropical fruit carbonated punch blend chilled on ice. High-turnover party cooler favorite.'
    },
    {
      id: 'energy-250',
      cat: 'energy',
      name: 'Cold Energy Drink Can',
      pack: '250 ml × 24 cans',
      price: 2280,
      tag: 'Hot item',
      stock: 'In stock',
      image: 'https://images.unsplash.com/photo-1622543925917-763c34d1a86e?auto=format&fit=crop&w=600&q=80',
      desc: 'High-caffeine taurine formulation for instant alertness. Top mover at night bakeries and fuel station kiosks.'
    },
    {
      id: 'energy-pet',
      cat: 'energy',
      name: 'Red Energy Drink PET',
      pack: '250 ml × 30 bottles',
      price: 540,
      tag: 'Value mover',
      stock: 'In stock',
      image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80',
      desc: 'Pocket-friendly mass-market energy boost in sleek PET bottles. Huge turnover volume across rural routes.'
    },
    {
      id: 'sports-500',
      cat: 'energy',
      name: 'Sports Isotonic Sparkling Fizz',
      pack: '500 ml × 24 bottles',
      price: 960,
      tag: 'Electrolyte',
      stock: 'In stock',
      image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80',
      desc: 'Sparkling electrolyte rehydration drink for football turf grounds, gym tuck shops, and summer outdoor stalls.'
    },
    {
      id: 'water-500',
      cat: 'water',
      name: 'Chilled Sparkling Soda Water 500ml',
      pack: '500 ml × 24 bottles',
      price: 140,
      tag: 'Daily staple',
      stock: 'In stock',
      image: 'https://images.unsplash.com/photo-1560023907-5f339617ea30?auto=format&fit=crop&w=600&q=80',
      desc: 'Crisp, crystal-clear sparkling soda water with punchy effervescence. Fast turnover for cooling refreshments & events.'
    },
    {
      id: 'water-1l',
      cat: 'water',
      name: 'Sparkling Mineral Soda Water 1L',
      pack: '1 L × 12 bottles',
      price: 110,
      tag: 'Best seller',
      stock: 'In stock',
      image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=600&q=80',
      desc: '1-Litre chilled sparkling soda water bottles. Essential stock for hotel tables, wayside kiosks, and juice bars.'
    },
    {
      id: 'water-2l',
      cat: 'water',
      name: 'Sparkling Soda Water 2L Travel Pack',
      pack: '2 L × 9 bottles',
      price: 150,
      tag: 'Travel pack',
      stock: 'In stock',
      image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=600&q=80',
      desc: 'Large travel sparkling soda bottles with long-lasting fizz. Very popular at highway bypass shops & restaurants.'
    },
    {
      id: 'water-20l',
      cat: 'water',
      name: 'Commercial Soda Dispenser Batch',
      pack: '1 commercial batch crate',
      price: 45,
      tag: 'Bulk refill',
      stock: 'In stock',
      image: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&w=600&q=80',
      desc: 'Commercial wholesale carbonated soft drink supply crate for marriage caterers, restaurant kitchens, and events.'
    },
    {
      id: 'goli',
      cat: 'soda',
      name: 'Kerala Goli Soda (Marble Bottle)',
      pack: '200 ml × 24 glass bottles',
      price: 240,
      tag: 'Kerala fav',
      stock: 'In stock',
      image: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&w=600&q=80',
      desc: 'Vintage Indian codd-neck marble goli soda on crushed ice. Nostalgic fizz punch in classic lemon and paneer flavors.'
    },
    {
      id: 'soda-750',
      cat: 'soda',
      name: 'Extra Fizz Club Soda PET',
      pack: '750 ml × 24 bottles',
      price: 480,
      tag: 'High carbonation',
      stock: 'In stock',
      image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80',
      desc: 'Ultra-carbonated premium club soda with punchy bubbles that hold strong for lemon sodas and cocktail mixers.'
    },
    {
      id: 'lemon-soda',
      cat: 'soda',
      name: 'Fresh Lemon Mint Soda',
      pack: '250 ml × 24 bottles',
      price: 360,
      tag: 'Refreshing',
      stock: 'In stock',
      image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80',
      desc: 'Ready-to-drink fizzy nimbu soda with real lemon juice extract, black salt, and natural mint notes.'
    },
    {
      id: 'tonic',
      cat: 'soda',
      name: 'Sparkling Tonic Water Can',
      pack: '300 ml × 24 cans',
      price: 1080,
      tag: 'Mixer',
      stock: 'In stock',
      image: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&w=600&q=80',
      desc: 'Infused with natural quinine and subtle botanical citrus. Essential mixer for upscale restaurants and clubs.'
    },
    {
      id: 'milk-badam',
      cat: 'dairy',
      name: 'Vanilla Cream Soda (Chilled Bottle)',
      pack: '180 ml × 30 bottles',
      price: 750,
      tag: 'High margin',
      stock: 'In stock',
      image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=600&q=80',
      desc: 'Smooth vanilla-infused sparkling cream soda with rich creamy mouthfeel and delicate sweetness. Huge bakery favorite.'
    },
    {
      id: 'milk-choco',
      cat: 'dairy',
      name: 'Dark Chocolate Malt Fizz (Chilled Bottle)',
      pack: '180 ml × 30 bottles',
      price: 600,
      tag: 'Kids favorite',
      stock: 'In stock',
      image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=600&q=80',
      desc: 'Carbonated dark chocolate malt soft drink with rich cocoa notes and fizzy kick. Fast mover in colleges and youth hangouts.'
    },
    {
      id: 'buttermilk',
      cat: 'dairy',
      name: 'Kerala Spiced Moru Fizz (Chilled Soda)',
      pack: '200 ml × 24 bottles',
      price: 360,
      tag: 'Summer special',
      stock: 'In stock',
      image: 'https://images.unsplash.com/photo-1560023907-5f339617ea30?auto=format&fit=crop&w=600&q=80',
      desc: 'Traditional ginger, green chilli, and curry leaf tempered sparkling spiced coolant. High volume noon orders.'
    }
  ];

  // --- SEEDED DEMO ORDERS FOR INSTANT LOOKUP ---
  const SEEDED_ORDERS = [
    {
      id: 'CH-PTA-8492',
      createdAt: '2026-11-17T06:45:00.000Z',
      branchId: 'pathanamthitta',
      branchName: 'Pathanamthitta (Central Hub)',
      shopName: 'Annapoorna Bakers & Cool Bar',
      contactPerson: 'Suresh Kumar',
      phone: '9447123456',
      address: 'College Road, Near Catholicate College, Pathanamthitta',
      deliverySlot: 'morning',
      deliverySlotLabel: 'Morning Route (6:30 AM – 9:00 AM)',
      paymentMethod: 'cod',
      paymentMethodLabel: 'Cash on Route Delivery',
      status: 'out_for_delivery',
      statusLabel: 'Out for Delivery (Fleet Van KL-03-8841)',
      vanInfo: 'Kerala Fleet Van KL-03-8841 (Driver: Varghese K., +91 94470 50905)',
      timeline: [
        { status: 'placed', title: 'Order Placed', time: 'Today, 6:45 AM', done: true },
        { status: 'confirmed', title: 'Route Confirmed', time: 'Today, 6:55 AM', done: true },
        { status: 'packed', title: 'Chilled & Crated', time: 'Today, 7:15 AM', done: true },
        { status: 'out_for_delivery', title: 'Out on Van', time: 'Today, 7:45 AM', done: true },
        { status: 'delivered', title: 'Delivered', time: null, done: false }
      ],
      items: [
        { id: 'cola-250', name: 'Cola Glass Bottle (Chilled)', pack: '250 ml × 24 bottles', price: 360, qty: 5, total: 1800 },
        { id: 'orange-600', name: 'Orange Fizz Sparkling PET', pack: '600 ml × 24 bottles', price: 800, qty: 3, total: 2400 },
        { id: 'goli', name: 'Kerala Goli Soda (Marble Bottle)', pack: '200 ml × 24 glass bottles', price: 240, qty: 4, total: 960 }
      ],
      totalCases: 12,
      subtotal: 5160,
      discountPercent: 3,
      discountAmount: 154.8,
      grandTotal: 5005,
      notes: 'Please deliver in returnable plastic crates.'
    },
    {
      id: 'CH-TVL-9104',
      createdAt: '2026-11-17T08:15:00.000Z',
      branchId: 'thiruvalla',
      branchName: 'Thiruvalla Commercial Hub',
      shopName: 'Crossway Cafe & Bakers',
      contactPerson: 'Mathew Varghese',
      phone: '9447012345',
      address: 'MC Road, Crossway Junction, Thiruvalla',
      deliverySlot: 'afternoon',
      deliverySlotLabel: 'Afternoon Express (1:30 PM – 4:00 PM)',
      paymentMethod: 'upi',
      paymentMethodLabel: 'UPI on Unloading',
      status: 'confirmed',
      statusLabel: 'Confirmed & Slotted for Afternoon Fleet',
      vanInfo: 'Thiruvalla Fleet Van KL-27-4019 (Driver: Roy Thomas)',
      timeline: [
        { status: 'placed', title: 'Order Placed', time: 'Today, 8:15 AM', done: true },
        { status: 'confirmed', title: 'Route Confirmed', time: 'Today, 8:25 AM', done: true },
        { status: 'packed', title: 'Chilled & Crated', time: null, done: false },
        { status: 'out_for_delivery', title: 'Out on Van', time: null, done: false },
        { status: 'delivered', title: 'Delivered', time: null, done: false }
      ],
      items: [
        { id: 'mango-200', name: 'Mango Sparkling Fruit Fizz (Chilled)', pack: '200 ml × 30 cans/packs', price: 480, qty: 15, total: 7200 },
        { id: 'lime-750', name: 'Clear Lemon-Lime Sparkling', pack: '750 ml × 24 bottles', price: 900, qty: 10, total: 9000 },
        { id: 'energy-250', name: 'Lightning Energy Drink (Ice Chilled)', pack: '250 ml × 24 cans', price: 1800, qty: 5, total: 9000 }
      ],
      totalCases: 30,
      subtotal: 25200,
      discountPercent: 5,
      discountAmount: 1260,
      grandTotal: 23940,
      notes: 'Unload at cafe side entrance near kitchen.'
    }
  ];

  // --- APPLICATION STATE ---
  let products = [...DEFAULT_PRODUCTS];
  let currentBranchId = localStorage.getItem('chillhub_branch') || 'pathanamthitta';
  let activeFilter = 'all';
  let searchQuery = '';
  const cart = new Map();

  // Load cart from localStorage
  try {
    const savedCart = localStorage.getItem('chillhub_cart');
    if (savedCart) {
      const parsed = JSON.parse(savedCart);
      Object.entries(parsed).forEach(([id, qty]) => {
        if (qty > 0) cart.set(id, qty);
      });
    }
  } catch (e) {
    console.warn('Failed to load cart from localStorage', e);
  }

  // --- DOM HELPER SELECTORS ---
  const $ = sel => document.querySelector(sel);
  const $$ = sel => document.querySelectorAll(sel);
  const fmt = n => '₹' + Number(n).toLocaleString('en-IN');
  const escapeHtml = str => String(str || '').replace(/[&<>'"]/g, tag => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
  }[tag] || tag));

  // --- API CLIENT WITH ROBUST FALLBACK ---
  async function apiRequest(endpoint, options = {}) {
    try {
      const res = await fetch(endpoint, {
        headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
        ...options
      });
      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson.error || `HTTP ${res.status}`);
      }
      return await res.json();
    } catch (err) {
      console.warn(`[ChillHub API] ${options.method || 'GET'} ${endpoint} error:`, err.message);
      throw err;
    }
  }

  // Save cart helper
  function saveCart() {
    try {
      const obj = {};
      cart.forEach((qty, id) => { obj[id] = qty; });
      localStorage.setItem('chillhub_cart', JSON.stringify(obj));
    } catch (e) {
      console.warn('Failed to persist cart', e);
    }
  }

  // Get active branch object
  function getBranch() {
    return BRANCHES.find(b => b.id === currentBranchId) || BRANCHES[0];
  }

  // Toast Notification
  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      t.classList.remove('show');
    }, 3200);
  }

  // --- BRANCH LOGISTICS UI SYNC ---
  function setBranch(branchId) {
    const found = BRANCHES.find(b => b.id === branchId);
    if (!found) return;
    currentBranchId = branchId;
    localStorage.setItem('chillhub_branch', branchId);
    renderBranchUI();
    updateCart(false);
    toast(`Switched delivery route to ${found.name}`);
  }

  function renderBranchUI() {
    const b = getBranch();

    // 1. Header branch pill
    const headerBranchName = $('#headerBranchName');
    const headerBranchBadge = $('#headerBranchBadge');
    if (headerBranchName) headerBranchName.textContent = b.name.replace(' (Central Hub)', '').replace(' Commercial Hub', '').replace(' Central Depot', '').replace(' Foothills Hub', '').replace(' Forest Valley Depot', '');
    if (headerBranchBadge) headerBranchBadge.textContent = b.badge;

    // 2. Mobile nav branch indicator
    const mobileBranchLabel = $('#mobileBranchLabel') || $('#navBranchName');
    if (mobileBranchLabel) mobileBranchLabel.textContent = `${b.name} (${b.badge})`;

    // 3. Hero town selector pills active state
    $$('.quick-hub-pill').forEach(pill => {
      pill.classList.toggle('is-active', pill.dataset.hubId === b.id);
    });

    // 4. Delivery & Logistics Section Info
    const deliveryBranchTitle = $('#deliveryBranchTitle');
    const deliveryLead = $('#deliveryLead');
    const deliveryAddress = $('#deliveryAddress');
    const deliveryHours = $('#deliveryHours');
    const selectedBranchName = $('#selectedBranchName');
    const selectedBranchTagline = $('#selectedBranchTagline');
    const selectedBranchArea = $('#selectedBranchArea');
    const selectedBranchAddress = $('#selectedBranchAddress');
    const selectedBranchHours = $('#selectedBranchHours');
    const selectedBranchPhone = $('#selectedBranchPhone');
    const selectedBranchDelivery = $('#selectedBranchDelivery');

    if (deliveryBranchTitle) deliveryBranchTitle.textContent = `${b.name} — Route Fleet`;
    if (deliveryLead) deliveryLead.textContent = b.deliveryInfo;
    if (deliveryAddress) deliveryAddress.textContent = b.address;
    if (deliveryHours) deliveryHours.textContent = b.hours;
    if (selectedBranchName) selectedBranchName.textContent = b.name;
    if (selectedBranchTagline) selectedBranchTagline.textContent = b.tagline;
    if (selectedBranchArea) selectedBranchArea.textContent = b.area;
    if (selectedBranchAddress) selectedBranchAddress.textContent = b.address;
    if (selectedBranchHours) selectedBranchHours.textContent = b.hours;
    if (selectedBranchPhone) {
      selectedBranchPhone.textContent = b.phone;
      selectedBranchPhone.href = `tel:${b.phone.replace(/[\s-]/g, '')}`;
    }
    if (selectedBranchDelivery) selectedBranchDelivery.textContent = b.deliveryInfo;

    // 5. Render Branch-specific Route Van Schedule Table
    const routesList = $('#routesList');
    if (routesList && b.routes) {
      routesList.innerHTML = b.routes.map(r => `
        <li>
          <div>
            <span class="route-place">${escapeHtml(r.place)}</span>
            <span class="route-badge">${escapeHtml(r.badge)}</span>
          </div>
          <em>${escapeHtml(r.time)}</em>
        </li>
      `).join('');
    }

    // 5b. Render Hub Directory Grid on routes.html if present
    const allHubsGrid = $('#allHubsGrid');
    if (allHubsGrid) {
      allHubsGrid.innerHTML = BRANCHES.map(br => `
        <article class="branch-card ${br.id === b.id ? 'is-active' : ''}" data-hub-card="${br.id}">
          <div class="branch-card__head">
            <div>
              <span class="branch-badge">${escapeHtml(br.badge)}</span>
              <h3 class="branch-card__title">${escapeHtml(br.name)}</h3>
              <p class="branch-card__area">${escapeHtml(br.area)}</p>
            </div>
            <span class="branch-check" aria-hidden="true">✓</span>
          </div>
          <p class="branch-card__address">📍 ${escapeHtml(br.address)}</p>
          <p class="branch-card__meta">⏰ ${escapeHtml(br.hours)}</p>
          <p class="branch-card__meta">🚚 ${escapeHtml(br.deliveryInfo)}</p>
          <div class="branch-card__foot">
            <a href="tel:${br.phone.replace(/[\s-]/g, '')}" class="branch-phone">${escapeHtml(br.phone)}</a>
            <button type="button" class="btn ${br.id === b.id ? 'btn--outline' : 'btn--primary'} btn--sm" data-switch-hub="${br.id}">
              ${br.id === b.id ? '✓ Active Hub' : 'Set Active Hub'}
            </button>
          </div>
        </article>
      `).join('');
    }

    // 6. Sync Modal branch cards
    $$('.branch-card').forEach(card => {
      card.classList.toggle('is-active', card.dataset.branchId === b.id);
    });

    // 7. Sync Checkout & Dealership Form branch selects
    const chkBranchSelect = $('#chkBranchSelect');
    if (chkBranchSelect && !chkBranchSelect.options.length) {
      chkBranchSelect.innerHTML = BRANCHES.map(br => `<option value="${br.id}">${br.name} (${br.badge})</option>`).join('');
    }
    if (chkBranchSelect) chkBranchSelect.value = b.id;

    const dealerBranchSelect = $('#dealerBranchSelect');
    if (dealerBranchSelect && !dealerBranchSelect.options.length) {
      dealerBranchSelect.innerHTML = BRANCHES.map(br => `<option value="${br.id}">${br.name} (${br.badge})</option>`).join('');
    }
    if (dealerBranchSelect) dealerBranchSelect.value = b.id;
  }

  // --- CATALOG & PRODUCT ENGINE ---
  async function loadProductsFromBackend() {
    try {
      const data = await apiRequest('/api/products');
      if (data && Array.isArray(data.products) && data.products.length > 0) {
        products = data.products;
      }
    } catch (e) {
      // Use DEFAULT_PRODUCTS already seeded
    }
    renderProducts();
  }

  function renderProducts() {
    const grid = $('#products') || $('#productsGrid');
    if (!grid) return;

    const emptyEl = $('#empty');

    let filtered = products.filter(p => {
      const matchesCat = activeFilter === 'all' || p.cat === activeFilter;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = !q ||
        p.name.toLowerCase().includes(q) ||
        p.pack.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        (p.tag && p.tag.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });

    if (filtered.length === 0) {
      if (emptyEl) {
        emptyEl.hidden = false;
        grid.innerHTML = '';
      } else {
        grid.innerHTML = `
          <div class="empty" style="grid-column: 1 / -1; padding: 3rem 1rem;">
            <p style="font-size: 1.25rem; font-weight: 800; color: var(--color-ink);">No soft drinks found matching "${escapeHtml(searchQuery)}"</p>
            <p style="color: var(--color-text-muted); margin-top: 6px;">Try clearing search or choosing another category filter.</p>
          </div>
        `;
      }
      return;
    }

    if (emptyEl) emptyEl.hidden = true;

    const maxItems = parseInt(grid.dataset.limit || '0', 10);
    const itemsToRender = maxItems > 0 ? filtered.slice(0, maxItems) : filtered;

    grid.innerHTML = itemsToRender.map(p => {
      const qtyInCart = cart.get(p.id) || 0;
      const countMatch = p.pack.match(/×\s*(\d+)/);
      const unitsPerCase = countMatch ? parseInt(countMatch[1], 10) : 24;
      const unitPrice = (p.price / unitsPerCase).toFixed(1);

      return `
        <article class="product-card" data-product-id="${p.id}">
          <div class="product-card__media">
            <img src="${p.image}" alt="${escapeHtml(p.name)}" loading="lazy">
            <div class="product-card__badges">
              <span class="tag tag--cat">${p.cat.toUpperCase()}</span>
              ${p.tag ? `<span class="tag tag--feature">${escapeHtml(p.tag)}</span>` : ''}
            </div>
            <div class="stock-pill">
              <span class="stock-dot"></span>
              <span>${escapeHtml(p.stock || 'In Stock')}</span>
            </div>
          </div>

          <div class="product-card__content">
            <div>
              <h3 class="product-card__title">${escapeHtml(p.name)}</h3>
              <p class="product-card__pack">${escapeHtml(p.pack)}</p>
            </div>
            <p class="product-card__desc">${escapeHtml(p.desc)}</p>

            <div class="product-card__pricing">
              <div>
                <div class="price-wrap">
                  <span class="price-val">${fmt(p.price)}</span>
                  <span class="price-unit">/ case</span>
                </div>
                <span class="price-unit-breakdown">₹${unitPrice} per bottle / can</span>
              </div>
              <div style="text-align: right;">
                <span class="price-tax">Wholesale B2B</span>
                <span class="profit-pill">25% Retail Margin</span>
              </div>
            </div>

            <div class="product-card__actions">
              <div class="qty" data-product="${p.id}">
                <button type="button" data-step="-1" aria-label="Decrease quantity">−</button>
                <input type="number" min="1" max="999" value="${qtyInCart > 0 ? qtyInCart : 1}" aria-label="Cases quantity">
                <button type="button" data-step="1" aria-label="Increase quantity">+</button>
              </div>
              <button type="button" class="btn btn--primary add-btn" data-add="${p.id}">
                ${qtyInCart > 0 ? `In Order (${qtyInCart}) ✓` : 'Add to Order +'}
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  // --- CART & VOLUME DISCOUNT ENGINE ---
  function updateCart(openDrawer = false) {
    let totalCases = 0;
    let subtotal = 0;
    const items = [];

    cart.forEach((qty, id) => {
      const p = products.find(item => item.id === id);
      if (p && qty > 0) {
        totalCases += qty;
        subtotal += p.price * qty;
        items.push({ p, qty, total: p.price * qty });
      }
    });

    // Tier Volume Discount Logic:
    // < 5 cases: standard warehouse pickup / under route MOQ
    // 5 - 24 cases: Tier 1 (Free Door Route Delivery)
    // 25 - 99 cases: Tier 2 (Bulk Buyer: extra 3% wholesale discount)
    // 100+ cases: Tier 3 (Event / Sub-Dealer: extra 5% wholesale rebate)
    let discountPercent = 0;
    let discountTierName = 'Standard Route Rate';
    if (totalCases >= 100) {
      discountPercent = 5;
      discountTierName = 'Tier 3 (Event / Sub-Dealer 5% OFF)';
    } else if (totalCases >= 25) {
      discountPercent = 3;
      discountTierName = 'Tier 2 (Bulk Buyer 3% OFF)';
    } else if (totalCases >= 5) {
      discountPercent = 0;
      discountTierName = 'Tier 1 (Retail Route Delivery Unlocked)';
    }

    const discountAmount = Math.round(subtotal * (discountPercent / 100));
    const grandTotal = Math.max(0, subtotal - discountAmount);

    // Update Header Badge
    const cartCount = $('#cartCount');
    if (cartCount) {
      cartCount.textContent = totalCases;
      cartCount.classList.remove('bump');
      void cartCount.offsetWidth;
      cartCount.classList.add('bump');
    }

    // Update Drawer Elements
    const drawerBranchLabel = $('#drawerBranchLabel');
    if (drawerBranchLabel) drawerBranchLabel.textContent = getBranch().name;

    const drawerItems = $('#drawerItems');
    const drawerEmpty = $('#drawerEmpty');
    const totalCasesEl = $('#totalCases');
    const drawerSubtotal = $('#drawerSubtotal');
    const drawerDiscountRow = $('#drawerDiscountRow');
    const drawerDiscount = $('#drawerDiscount');
    const totalValue = $('#totalValue');
    const openCheckoutModalBtn = $('#openCheckoutModalBtn');

    if (totalCasesEl) totalCasesEl.textContent = `${totalCases} case${totalCases !== 1 ? 's' : ''}`;
    if (drawerSubtotal) drawerSubtotal.textContent = fmt(subtotal);
    if (totalValue) totalValue.textContent = fmt(grandTotal);

    if (drawerDiscountRow && drawerDiscount) {
      if (discountAmount > 0) {
        drawerDiscountRow.style.display = 'flex';
        drawerDiscount.textContent = `-${fmt(discountAmount)} (${discountPercent}% OFF)`;
      } else {
        drawerDiscountRow.style.display = 'none';
      }
    }

    // Progress bar and Tier message
    const tierProgressBar = $('#tierProgressBar');
    const tierNote = $('#tierNote');
    if (tierNote && tierProgressBar) {
      if (totalCases >= 100) {
        tierNote.innerHTML = `<strong>★ Tier 3 Unlocked!</strong> 5% wholesale rebate + free cooler placement eligibility.`;
        tierProgressBar.style.width = '100%';
      } else if (totalCases >= 25) {
        const remaining = 100 - totalCases;
        tierNote.innerHTML = `<strong>✓ Tier 2 Active (3% OFF)!</strong> Add ${remaining} more cases to unlock 5% event dealer rebate.`;
        tierProgressBar.style.width = `${Math.min(100, (totalCases / 100) * 100)}%`;
      } else if (totalCases >= 5) {
        const remaining = 25 - totalCases;
        tierNote.innerHTML = `Route delivery eligible! Add <strong>${remaining} more case${remaining > 1 ? 's' : ''}</strong> to unlock 3% bulk discount.`;
        tierProgressBar.style.width = `${(totalCases / 25) * 60}%`;
      } else if (totalCases > 0) {
        const remaining = 5 - totalCases;
        tierNote.innerHTML = `Warehouse pickup available. Add <strong>${remaining} more case${remaining > 1 ? 's' : ''}</strong> for door-step route van delivery.`;
        tierProgressBar.style.width = `${(totalCases / 5) * 20}%`;
      } else {
        tierNote.textContent = 'Add 5 cases to unlock scheduled route van delivery.';
        tierProgressBar.style.width = '0%';
      }
    }

    // Drawer Empty state & List rendering
    if (items.length === 0) {
      if (drawerEmpty) drawerEmpty.hidden = false;
      if (drawerItems) drawerItems.innerHTML = '';
      if (openCheckoutModalBtn) openCheckoutModalBtn.setAttribute('aria-disabled', 'true');
    } else {
      if (drawerEmpty) drawerEmpty.hidden = true;
      if (openCheckoutModalBtn) openCheckoutModalBtn.removeAttribute('aria-disabled');

      if (drawerItems) {
        drawerItems.innerHTML = items.map(({ p, qty, total }) => `
          <li class="cart-item" data-cart-item="${p.id}">
            <img src="${p.image}" alt="${escapeHtml(p.name)}" class="cart-item__thumb">
            <div class="cart-item__details">
              <h4 class="cart-item__title">${escapeHtml(p.name)}</h4>
              <p class="cart-item__meta">${escapeHtml(p.pack)} · ${fmt(p.price)}/case</p>
              <b style="color: var(--color-ink); font-size: 0.95rem;">${fmt(total)}</b>
            </div>
            <div class="qty qty--sm" data-cart="${p.id}">
              <button type="button" data-cstep="-1" aria-label="Decrease quantity">−</button>
              <input type="number" min="0" max="999" value="${qty}" aria-label="Cases quantity">
              <button type="button" data-cstep="1" aria-label="Increase quantity">+</button>
            </div>
          </li>
        `).join('');
      }
    }

    // Direct WhatsApp order button
    const sendWa = $('#sendWa');
    if (sendWa) {
      const b = getBranch();
      if (items.length > 0) {
        const lines = items.map(({ p, qty, total }, idx) => `${idx + 1}. *${qty} × ${p.name}* (${p.pack}) = ${fmt(total)}`).join('\n');
        const text =
`*CHILLHUB WHOLESALE ORDER REQUEST*
----------------------------------------
📍 *Dispatch Branch:* ${b.name}
🏢 *Branch Address:* ${b.address}
📞 *Branch Phone:* ${b.phone}
----------------------------------------
*ORDERED CHILLED CASES:*
${lines}

----------------------------------------
📦 *Total Cases:* ${totalCases} cases
💰 *Subtotal:* ${fmt(subtotal)}
🏷️ *Volume Tier:* ${discountTierName}
💵 *Estimated Total:* ${fmt(grandTotal)}

----------------------------------------
*SHOP / BUSINESS DETAILS:*
Shop Name: 
Contact Person & Phone: 
Location / Landmark: 
Preferred Slot: Morning Route (6:30 AM – 9:00 AM)

_Please confirm stock and dispatch van departure time._`;

        sendWa.href = `https://wa.me/${b.waNumber}?text=${encodeURIComponent(text)}`;
        sendWa.removeAttribute('aria-disabled');
      } else {
        sendWa.href = '#';
        sendWa.setAttribute('aria-disabled', 'true');
      }
    }

    // Checkout modal & dedicated Cart Page summary fields
    const chkBranchName = $('#chkBranchName');
    const chkTotalCases = $('#chkTotalCases');
    const chkGrandTotal = $('#chkGrandTotal');
    if (chkBranchName) chkBranchName.textContent = getBranch().name;
    if (chkTotalCases) chkTotalCases.textContent = `${totalCases} case${totalCases !== 1 ? 's' : ''}`;
    if (chkGrandTotal) chkGrandTotal.textContent = fmt(grandTotal);

    const cartPageBranchLabel = $('#cartPageBranchLabel');
    const cartPageCases = $('#cartPageCases');
    const cartPageSubtotal = $('#cartPageSubtotal');
    const cartPageDiscountRow = $('#cartPageDiscountRow');
    const cartPageDiscount = $('#cartPageDiscount');
    const cartPageTotal = $('#cartPageTotal');
    const cartPageTierBar = $('#cartPageTierBar');
    const cartPageTierNote = $('#cartPageTierNote');
    const cartPageItems = $('#cartPageItems');
    const cartPageEmpty = $('#cartPageEmpty');
    const cartPageWaBtn = $('#cartPageWaBtn');

    if (cartPageBranchLabel) cartPageBranchLabel.textContent = getBranch().name;
    if (cartPageCases) cartPageCases.textContent = `${totalCases} case${totalCases !== 1 ? 's' : ''}`;
    if (cartPageSubtotal) cartPageSubtotal.textContent = fmt(subtotal);
    if (cartPageTotal) cartPageTotal.textContent = fmt(grandTotal);
    if (cartPageDiscountRow && cartPageDiscount) {
      if (discountAmount > 0) {
        cartPageDiscountRow.style.display = 'flex';
        cartPageDiscount.textContent = `-${fmt(discountAmount)} (${discountPercent}% OFF)`;
      } else {
        cartPageDiscountRow.style.display = 'none';
      }
    }
    if (cartPageTierBar && tierProgressBar) cartPageTierBar.style.width = tierProgressBar.style.width;
    if (cartPageTierNote && tierNote) cartPageTierNote.innerHTML = tierNote.innerHTML;
    if (cartPageTierBar && !tierProgressBar) {
      if (totalCases >= 100) {
        cartPageTierBar.style.width = '100%';
        if (cartPageTierNote) cartPageTierNote.innerHTML = '<strong>★ Tier 3 Unlocked!</strong> 5% wholesale rebate + free cooler placement eligibility.';
      } else if (totalCases >= 25) {
        cartPageTierBar.style.width = `${Math.min(100, (totalCases / 100) * 100)}%`;
        if (cartPageTierNote) cartPageTierNote.innerHTML = `<strong>✓ Tier 2 Active (3% OFF)!</strong> Add ${100 - totalCases} more cases for 5% rebate.`;
      } else if (totalCases >= 5) {
        cartPageTierBar.style.width = `${(totalCases / 25) * 60}%`;
        if (cartPageTierNote) cartPageTierNote.innerHTML = `Route delivery unlocked! Add <strong>${25 - totalCases} more case${25 - totalCases > 1 ? 's' : ''}</strong> for 3% bulk discount.`;
      } else if (totalCases > 0) {
        cartPageTierBar.style.width = `${(totalCases / 5) * 20}%`;
        if (cartPageTierNote) cartPageTierNote.innerHTML = `Add <strong>${5 - totalCases} more case${5 - totalCases > 1 ? 's' : ''}</strong> for door-step route van delivery.`;
      } else {
        cartPageTierBar.style.width = '0%';
        if (cartPageTierNote) cartPageTierNote.textContent = 'Add 5 cases to unlock scheduled route van delivery.';
      }
    }

    if (cartPageItems) {
      if (items.length === 0) {
        if (cartPageEmpty) cartPageEmpty.hidden = false;
        cartPageItems.innerHTML = '';
      } else {
        if (cartPageEmpty) cartPageEmpty.hidden = true;
        cartPageItems.innerHTML = items.map(({ p, qty, total }) => `
          <li class="cart-page-item" data-cart-item="${p.id}">
            <img src="${p.image}" alt="${escapeHtml(p.name)}" class="cart-page-item__thumb">
            <div class="cart-page-item__info">
              <h4 class="cart-page-item__title">${escapeHtml(p.name)}</h4>
              <p class="cart-page-item__meta">${escapeHtml(p.pack)} · <strong>${fmt(p.price)}</strong> / case</p>
            </div>
            <div class="cart-page-item__actions">
              <div class="qty qty--sm" data-cart="${p.id}">
                <button type="button" data-cstep="-1" aria-label="Decrease quantity">−</button>
                <input type="number" min="0" max="999" value="${qty}" aria-label="Cases quantity">
                <button type="button" data-cstep="1" aria-label="Increase quantity">+</button>
              </div>
              <div class="cart-page-item__total">${fmt(total)}</div>
              <button type="button" class="cart-remove-btn" data-cremove="${p.id}" aria-label="Remove ${escapeHtml(p.name)}">Remove</button>
            </div>
          </li>
        `).join('');
      }
    }

    if (cartPageWaBtn && sendWa) {
      cartPageWaBtn.href = sendWa.href;
      if (items.length === 0) cartPageWaBtn.setAttribute('aria-disabled', 'true');
      else cartPageWaBtn.removeAttribute('aria-disabled');
    } else if (cartPageWaBtn) {
      const b = getBranch();
      if (items.length > 0) {
        const lines = items.map(({ p, qty, total }, idx) => `${idx + 1}. *${qty} × ${p.name}* (${p.pack}) = ${fmt(total)}`).join('\n');
        const text = `*CHILLHUB WHOLESALE ORDER REQUEST*\n📍 *Dispatch Branch:* ${b.name}\n\n${lines}\n\n📦 *Total Cases:* ${totalCases} cases\n💵 *Estimated Total:* ${fmt(grandTotal)}`;
        cartPageWaBtn.href = `https://wa.me/${b.waNumber}?text=${encodeURIComponent(text)}`;
        cartPageWaBtn.removeAttribute('aria-disabled');
      } else {
        cartPageWaBtn.href = '#';
        cartPageWaBtn.setAttribute('aria-disabled', 'true');
      }
    }

    if (openDrawer) {
      const drawer = $('#drawer');
      const backdrop = $('#backdrop');
      if (drawer) drawer.classList.add('open');
      if (backdrop) backdrop.hidden = false;
      document.body.style.overflow = 'hidden';
    }
  }

  // --- CHECKOUT & ORDER PLACEMENT ENGINE ---
  const checkoutModal = $('#checkoutModal');
  const openCheckoutModalBtn = $('#openCheckoutModalBtn');
  const closeCheckoutModal = $('#closeCheckoutModal');
  const checkoutForm = $('#checkoutForm');
  const submitOrderBtn = $('#submitOrderBtn');
  const chkStatus = $('#chkStatus');

  function openCheckout() {
    if (cart.size === 0) {
      toast('Your order is empty. Please add chilled drinks from the catalog.');
      return;
    }
    // Close drawer
    const drawer = $('#drawer');
    if (drawer) drawer.classList.remove('open');

    // Pre-populate checkout details
    updateCart(false);
    if (checkoutModal) checkoutModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeCheckout() {
    if (checkoutModal) checkoutModal.classList.remove('open');
    const backdrop = $('#backdrop');
    if (backdrop) backdrop.hidden = true;
    document.body.style.overflow = '';
    if (chkStatus) {
      chkStatus.textContent = '';
      chkStatus.className = 'form__status';
    }
  }

  if (openCheckoutModalBtn) openCheckoutModalBtn.addEventListener('click', openCheckout);
  if (closeCheckoutModal) closeCheckoutModal.addEventListener('click', closeCheckout);

  if (checkoutForm) {
    checkoutForm.addEventListener('submit', async e => {
      e.preventDefault();
      if (chkStatus) {
        chkStatus.textContent = '';
        chkStatus.className = 'form__status';
      }

      const fd = new FormData(checkoutForm);
      const shopName = (fd.get('shopName') || '').trim();
      const contactPerson = (fd.get('contactPerson') || '').trim();
      const phone = (fd.get('phone') || '').trim();
      const branchId = fd.get('branchId') || currentBranchId;
      const address = (fd.get('address') || '').trim();
      const deliverySlot = fd.get('deliverySlot') || 'morning';
      const paymentMethod = fd.get('paymentMethod') || 'cod';
      const notes = (fd.get('notes') || '').trim();

      if (!shopName || !contactPerson || !phone || !address) {
        if (chkStatus) {
          chkStatus.textContent = 'Please fill in all required shop and contact fields.';
          chkStatus.className = 'form__status err';
        }
        return;
      }

      // Format items array from cart
      const orderItems = [];
      cart.forEach((qty, id) => {
        if (qty > 0) orderItems.push({ id, qty });
      });

      if (orderItems.length === 0) {
        if (chkStatus) {
          chkStatus.textContent = 'No items in order. Please add products from catalog.';
          chkStatus.className = 'form__status err';
        }
        return;
      }

      const payload = {
        branchId,
        shopName,
        contactPerson,
        phone,
        address,
        deliverySlot,
        paymentMethod,
        notes,
        items: orderItems
      };

      if (submitOrderBtn) {
        submitOrderBtn.disabled = true;
        submitOrderBtn.textContent = 'Confirming Route Dispatch...';
      }

      let createdOrder = null;

      try {
        const res = await apiRequest('/api/orders', {
          method: 'POST',
          body: JSON.stringify(payload)
        });
        if (res && res.success && res.order) {
          createdOrder = res.order;
        }
      } catch (err) {
        console.warn('Backend order submission fallback: saving locally', err);
        // Offline / Static Server Fallback Generator
        const targetBranch = BRANCHES.find(b => b.id === branchId) || getBranch();
        const randId = 'CH-' + (branchId.slice(0, 3).toUpperCase()) + '-' + Math.floor(1000 + Math.random() * 9000);
        
        let subtotal = 0;
        let totalCases = 0;
        const mappedItems = orderItems.map(item => {
          const p = products.find(prod => prod.id === item.id) || { name: item.id, pack: 'Case', price: 500 };
          const itemTotal = p.price * item.qty;
          subtotal += itemTotal;
          totalCases += item.qty;
          return { id: item.id, name: p.name, pack: p.pack, price: p.price, qty: item.qty, total: itemTotal };
        });

        let discountPercent = totalCases >= 100 ? 5 : (totalCases >= 25 ? 3 : 0);
        let discountAmount = Math.round(subtotal * (discountPercent / 100));
        let grandTotal = subtotal - discountAmount;

        createdOrder = {
          id: randId,
          createdAt: new Date().toISOString(),
          branchId,
          branchName: targetBranch.name,
          shopName,
          contactPerson,
          phone,
          address,
          deliverySlot,
          deliverySlotLabel: deliverySlot === 'morning' ? 'Morning Route (6:30 AM – 9:00 AM)' : 'Afternoon Express (1:30 PM – 4:00 PM)',
          paymentMethod,
          paymentMethodLabel: paymentMethod === 'cod' ? 'Cash on Route Delivery' : (paymentMethod === 'upi' ? 'UPI on Unloading' : 'Weekly Store Credit'),
          status: 'confirmed',
          statusLabel: 'Confirmed & Slotted for Route Dispatch',
          vanInfo: `Kerala Fleet Van (Driver Assigned on Morning Route, ${targetBranch.phone})`,
          timeline: [
            { status: 'placed', title: 'Order Placed', time: 'Just now', done: true },
            { status: 'confirmed', title: 'Route Confirmed', time: 'Just now', done: true },
            { status: 'packed', title: 'Chilled & Crated', time: null, done: false },
            { status: 'out_for_delivery', title: 'Out on Van', time: null, done: false },
            { status: 'delivered', title: 'Delivered', time: null, done: false }
          ],
          items: mappedItems,
          totalCases,
          subtotal,
          discountPercent,
          discountAmount,
          grandTotal,
          notes
        };

        // Save into local orders array
        try {
          const existing = JSON.parse(localStorage.getItem('chillhub_local_orders') || '[]');
          existing.unshift(createdOrder);
          localStorage.setItem('chillhub_local_orders', JSON.stringify(existing));
        } catch (e) {}
      } finally {
        if (submitOrderBtn) {
          submitOrderBtn.disabled = false;
          submitOrderBtn.textContent = 'Confirm & Place Wholesale Order ➔';
        }
      }

      if (createdOrder) {
        // Clear cart
        cart.clear();
        saveCart();
        updateCart(false);
        renderProducts();

        // Close checkout modal
        closeCheckout();

        // Show Success Confirmation Modal
        showSuccessModal(createdOrder);
      }
    });
  }

  // --- ORDER SUCCESS CONFIRMATION MODAL ---
  const successModal = $('#successModal');
  const successOrderId = $('#successOrderId');
  const successHubInfo = $('#successHubInfo');
  const successWaBtn = $('#successWaBtn');
  const successTrackBtn = $('#successTrackBtn');
  const closeSuccessModalBtn = $('#closeSuccessModalBtn');

  function showSuccessModal(order) {
    const b = BRANCHES.find(br => br.id === order.branchId) || getBranch();
    const msg =
`*ORDER CONFIRMATION DOCKET: ${order.id}*
----------------------------------------
🏪 *Shop Name:* ${order.shopName}
👤 *Contact:* ${order.contactPerson} (${order.phone})
📍 *Delivery Address:* ${order.address}
🏢 *Route Depot:* ${order.branchName}
🕒 *Slot:* ${order.deliverySlotLabel}
📦 *Total Cases:* ${order.totalCases} cases
💵 *Grand Total:* ${fmt(order.grandTotal)} (${order.paymentMethodLabel})
----------------------------------------
_Please confirm van dispatch time for order ${order.id}._`;
    const waHref = `https://wa.me/${b.waNumber}?text=${encodeURIComponent(msg)}`;

    // Dedicated cart.html inline confirmation panel
    const cartSuccessCard = $('#cartSuccessCard');
    const cartPageWorkspace = $('#cartPageWorkspace');
    if (cartSuccessCard) {
      if (cartPageWorkspace) cartPageWorkspace.hidden = true;
      cartSuccessCard.hidden = false;
      const cid = $('#cartSuccessOrderId');
      const csum = $('#cartSuccessSummary');
      const ctrack = $('#cartSuccessTrackLink');
      const cwa = $('#cartSuccessWaLink');
      if (cid) cid.textContent = order.id;
      if (ctrack) ctrack.href = `track.html?id=${encodeURIComponent(order.id)}`;
      if (cwa) cwa.href = waHref;
      if (csum) {
        const itemsListHtml = (order.items || []).map(it => `<li>${it.qty} × <b>${escapeHtml(it.name)}</b> (${escapeHtml(it.pack || '')}) — ${fmt(it.total || it.price * it.qty)}</li>`).join('');
        csum.innerHTML = `
          <div><b>Shop:</b> ${escapeHtml(order.shopName)} · <b>Contact:</b> ${escapeHtml(order.contactPerson)} (${escapeHtml(order.phone)})</div>
          <div><b>Address:</b> ${escapeHtml(order.address)}</div>
          <div><b>Dispatch Hub:</b> ${escapeHtml(order.branchName)} · <b>Slot:</b> ${escapeHtml(order.deliverySlotLabel)}</div>
          <div><b>Payment:</b> ${escapeHtml(order.paymentMethodLabel)} · <b>Grand Total:</b> <strong style="color: var(--color-primary);">${fmt(order.grandTotal)}</strong></div>
          ${order.notes ? `<div><b>Notes:</b> ${escapeHtml(order.notes)}</div>` : ''}
          <ul style="margin: 8px 0 0; padding-left: 18px;">${itemsListHtml}</ul>
        `;
      }
      cartSuccessCard.scrollIntoView({ behavior: 'smooth' });
      toast(`Wholesale order ${order.id} placed successfully!`);
      return;
    }

    if (!successModal) return;

    if (successOrderId) successOrderId.textContent = order.id;
    if (successHubInfo) {
      successHubInfo.innerHTML = `Dispatched via: <strong>${escapeHtml(order.branchName || 'Pathanamthitta Central')}</strong><br><small style="color: var(--color-text-muted);">Route Slot: ${escapeHtml(order.deliverySlotLabel || 'Morning Fleet')}</small>`;
    }

    if (successWaBtn) {
      successWaBtn.href = waHref;
    }

    if (successTrackBtn) {
      successTrackBtn.onclick = () => {
        closeSuccessModal();
        const trackSection = $('#track');
        const trackInput = $('#trackInput');
        if (trackSection && trackInput) {
          trackSection.scrollIntoView({ behavior: 'smooth' });
          trackInput.value = order.id;
          trackOrder(order.id);
        } else {
          window.location.href = `track.html?id=${encodeURIComponent(order.id)}`;
        }
      };
    }

    successModal.classList.add('open');
    document.body.style.overflow = 'hidden';
    toast(`Wholesale order ${order.id} placed successfully!`);
  }

  function closeSuccessModal() {
    if (successModal) successModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (closeSuccessModalBtn) closeSuccessModalBtn.addEventListener('click', closeSuccessModal);

  // --- LIVE ORDER TRACKING ENGINE ---
  const trackForm = $('#trackForm');
  const trackInput = $('#trackInput');
  const trackResult = $('#trackResult');

  async function trackOrder(query) {
    if (!query) return;
    const cleanQuery = query.trim();
    if (!trackResult) return;

    trackResult.hidden = false;
    trackResult.innerHTML = `
      <div style="text-align: center; padding: 2rem; color: var(--color-text-muted);">
        <p style="font-size: 1.1rem; font-weight: 700;">Connecting to Fleet Route GPS & Depot Dispatch...</p>
      </div>
    `;

    let order = null;

    // 1. Try Backend API
    try {
      const data = await apiRequest(`/api/orders/${encodeURIComponent(cleanQuery)}`);
      if (data && data.order) {
        order = data.order;
      }
    } catch (e) {
      // Backend not running or error, fall through to local
    }

    // 2. Check local storage orders
    if (!order) {
      try {
        const localOrders = JSON.parse(localStorage.getItem('chillhub_local_orders') || '[]');
        order = localOrders.find(o =>
          o.id.toUpperCase() === cleanQuery.toUpperCase() ||
          (o.phone && o.phone.replace(/\D/g, '').includes(cleanQuery.replace(/\D/g, '')))
        );
      } catch (e) {}
    }

    // 3. Check seeded demo orders
    if (!order) {
      order = SEEDED_ORDERS.find(o =>
        o.id.toUpperCase() === cleanQuery.toUpperCase() ||
        (o.phone && o.phone.replace(/\D/g, '').includes(cleanQuery.replace(/\D/g, '')))
      );
    }

    if (!order) {
      trackResult.innerHTML = `
        <div style="background: #fff3f2; border: 1.5px solid #fecaca; border-radius: var(--radius-lg); padding: 1.5rem; text-align: center;">
          <h3 style="color: #b91c1c; font-size: 1.15rem; font-weight: 800;">No Wholesale Order Found</h3>
          <p style="color: #7f1d1d; font-size: 0.9rem; margin-top: 6px;">
            We could not find any active dispatch matching "<strong>${escapeHtml(cleanQuery)}</strong>".
          </p>
          <p style="font-size: 0.82rem; color: var(--color-text-muted); margin-top: 8px;">
            Please double-check your Order Reference ID (e.g. <code>CH-PTA-8492</code>) or your 10-digit registered shop phone number.
          </p>
        </div>
      `;
      return;
    }

    renderTrackingOutput(order);
  }

  function renderTrackingOutput(order) {
    if (!trackResult) return;

    const b = BRANCHES.find(br => br.id === order.branchId) || getBranch();
    const statusMap = {
      placed: { label: 'Order Received', badge: 'status-badge--placed', pct: 15 },
      confirmed: { label: 'Confirmed & Route Slotted', badge: 'status-badge--confirmed', pct: 35 },
      packed: { label: 'Crated & Chilled in Hub', badge: 'status-badge--packed', pct: 60 },
      out_for_delivery: { label: 'Out for Delivery (On Van)', badge: 'status-badge--out_for_delivery', pct: 85 },
      delivered: { label: 'Delivered to Shop', badge: 'status-badge--delivered', pct: 100 }
    };

    const currentStatus = statusMap[order.status] || { label: order.statusLabel || order.status, badge: 'status-badge--confirmed', pct: 50 };

    // Stepper stages
    const stages = [
      { key: 'placed', label: 'Placed' },
      { key: 'confirmed', label: 'Confirmed' },
      { key: 'packed', label: 'Chilled & Crated' },
      { key: 'out_for_delivery', label: 'Out on Van' },
      { key: 'delivered', label: 'Delivered' }
    ];

    const currentStageIdx = stages.findIndex(s => s.key === order.status);

    const stepperHtml = stages.map((st, idx) => {
      const isDone = idx < currentStageIdx;
      const isCurrent = idx === currentStageIdx;
      const timeVal = (order.timeline && order.timeline[idx] && order.timeline[idx].time) ? order.timeline[idx].time : (isDone ? 'Completed' : 'Pending');
      return `
        <div class="stepper-step ${isDone ? 'is-done' : ''} ${isCurrent ? 'is-current' : ''}">
          <div class="stepper-node">${isDone ? '✓' : (idx + 1)}</div>
          <span class="stepper-title">${st.label}</span>
          <span class="stepper-time">${escapeHtml(timeVal)}</span>
        </div>
      `;
    }).join('');

    const itemsHtml = (order.items || []).map(it => `
      <li class="track-item-row">
        <div>
          <strong>${escapeHtml(it.name)}</strong>
          <span style="display: block; font-size: 0.76rem; color: var(--color-text-muted);">${escapeHtml(it.pack || '')}</span>
        </div>
        <div style="text-align: right;">
          <b>${it.qty} cases</b>
          <span style="display: block; font-size: 0.8rem; color: var(--color-accent); font-weight: 700;">${fmt(it.total || it.price * it.qty)}</span>
        </div>
      </li>
    `).join('');

    const waText = `Hi ChillHub ${b.name}, I am following up on Wholesale Order *${order.id}* for *${order.shopName}*. Current status is: *${currentStatus.label}*. What is the estimated van arrival time at our shop?`;

    trackResult.innerHTML = `
      <div class="track-result-header">
        <div>
          <span style="font-size: 0.78rem; text-transform: uppercase; font-weight: 800; color: #557875; display: block;">Order Reference</span>
          <span class="track-result-id">${escapeHtml(order.id)}</span>
        </div>
        <span class="track-status-badge ${currentStatus.badge}">
          ● ${escapeHtml(currentStatus.label)}
        </span>
      </div>

      <!-- Visual Progress Stepper -->
      <div class="order-stepper">
        <div class="order-stepper__bar" style="width: ${currentStatus.pct}%;"></div>
        ${stepperHtml}
      </div>

      <!-- Details Grid -->
      <div class="track-grid">
        <div class="track-info-card">
          <strong>Store & Delivery Destination</strong>
          <p>
            <b>${escapeHtml(order.shopName)}</b><br>
            Contact: ${escapeHtml(order.contactPerson)} (${escapeHtml(order.phone)})<br>
            Address: ${escapeHtml(order.address)}
          </p>
        </div>

        <div class="track-info-card">
          <strong>Fleet Dispatch & Logistics</strong>
          <p>
            Depot: <b>${escapeHtml(order.branchName || b.name)}</b><br>
            Route Slot: <b>${escapeHtml(order.deliverySlotLabel || 'Morning Fleet')}</b><br>
            Fleet Vehicle: ${escapeHtml(order.vanInfo || 'Kerala Fleet Van KL-03 (Chilled Crates)')}
          </p>
        </div>
      </div>

      <!-- Itemized Ordered Cases -->
      <div class="track-items-summary">
        <div class="track-items-head">
          <span>Ordered Cases (${order.totalCases} cases)</span>
        </div>
        <ul class="track-items-list">
          ${itemsHtml}
        </ul>
        <div style="background: #f8fbfa; padding: 12px 16px; display: flex; justify-content: space-between; align-items: baseline; border-top: 1px solid var(--color-border);">
          <span style="font-size: 0.88rem; font-weight: 700; color: #3d5a57;">Total Invoice Payable (${escapeHtml(order.paymentMethodLabel || 'COD')}):</span>
          <b style="font-size: 1.25rem; font-family: var(--font-display); color: var(--color-primary);">${fmt(order.grandTotal)}</b>
        </div>
      </div>

      <!-- Live Action Bar -->
      <div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-end;">
        <a class="btn btn--primary" href="https://wa.me/${b.waNumber}?text=${encodeURIComponent(waText)}" target="_blank" rel="noopener">
          WhatsApp Depot Dispatcher ➔
        </a>
      </div>
    `;
  }

  if (trackForm) {
    trackForm.addEventListener('submit', e => {
      e.preventDefault();
      const val = trackInput ? trackInput.value : '';
      trackOrder(val);
    });
  }

  // Demo Order IDs Click Handlers
  $$('.demo-id').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      if (trackInput) trackInput.value = id;
      trackOrder(id);
    });
  });

  // Quick track navigation shortcuts
  const trackTriggers = $$('a[href="#track"]');
  trackTriggers.forEach(btn => {
    btn.addEventListener('click', () => {
      const trackSec = $('#track');
      if (trackSec) {
        trackSec.scrollIntoView({ behavior: 'smooth' });
        if (trackInput) setTimeout(() => trackInput.focus(), 400);
      }
    });
  });

  // --- DISTRIBUTOR ADMIN OPERATIONS PORTAL ---
  const adminModal = $('#adminModal');
  const openAdminModalBtn = $('#openAdminModalBtn');
  const closeAdminModal = $('#closeAdminModal');
  const adminOrdersBody = $('#adminOrdersBody');
  const adminDealersBody = $('#adminDealersBody');
  const adminQuotesBody = $('#adminQuotesBody');
  const admTotalOrders = $('#admTotalOrders');
  const admTotalCases = $('#admTotalCases');
  const admActiveDispatches = $('#admActiveDispatches');
  const admTotalRevenue = $('#admTotalRevenue');
  const admTabOrdersCount = $('#admTabOrdersCount');
  const admTabDealersCount = $('#admTabDealersCount');
  const admTabQuotesCount = $('#admTabQuotesCount');
  const adminOrderSearch = $('#adminOrderSearch');
  const orderDetailModal = $('#orderDetailModal');
  const closeOrderDetailModalBtn = $('#closeOrderDetailModal');
  const orderDetailBody = $('#orderDetailBody');
  const exportOrdersCsvBtn = $('#exportOrdersCsvBtn');
  const exportAllJsonBtn = $('#exportAllJsonBtn');

  let adminDataCache = { orders: [], dealers: [], quotes: [], metrics: {} };

  // Admin Tab Navigation
  const adminTabs = $$('.admin-tab');
  adminTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      adminTabs.forEach(t => {
        const isCurrent = t === tab;
        t.classList.toggle('active', isCurrent);
        t.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
      });
      $$('.admin-tab-pane').forEach(pane => {
        pane.classList.toggle('active', pane.id === `pane${target.charAt(0).toUpperCase() + target.slice(1)}`);
      });
    });
  });

  async function openAdminPortal() {
    if (!adminModal) return;
    adminModal.classList.add('open');
    document.body.style.overflow = 'hidden';
    await loadAdminData();
  }

  function closeAdminPortal() {
    if (adminModal) adminModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  function closeOrderDetailModal() {
    if (orderDetailModal) orderDetailModal.classList.remove('open');
    if (!drawer?.classList.contains('open') && !branchModal?.classList.contains('open') && !checkoutModal?.classList.contains('open') && !adminModal?.classList.contains('open')) {
      const backdropEl = $('#backdrop');
      if (backdropEl) backdropEl.hidden = true;
      document.body.style.overflow = '';
    }
  }

  function openOrderDetailModal(orderId) {
    const order = adminDataCache.orders.find(o => o.id === orderId);
    if (!order || !orderDetailModal || !orderDetailBody) return;

    const shopName = order.shop_name || order.shopName || '';
    const contactPerson = order.contact_person || order.contactPerson || '—';
    const branchName = order.branch_name || order.branchName || order.branch_id || order.branchId || 'Pathanamthitta';
    const slotLabel = order.delivery_slot_label || order.deliverySlotLabel || order.delivery_slot || 'Morning Route';
    const paymentLabel = order.payment_method_label || order.paymentMethodLabel || order.payment_method || 'COD';
    const vanInfo = order.van_info || order.vanInfo || 'Assigned on dispatch';
    const totalCases = order.total_cases ?? order.totalCases ?? 0;
    const subtotal = order.subtotal ?? order.grand_total ?? order.grandTotal ?? 0;
    const discountPct = order.discount_percent ?? order.discountPercent ?? 0;
    const discountAmt = order.discount_amount ?? order.discountAmount ?? 0;
    const grandTotal = order.grand_total ?? order.grandTotal ?? 0;
    const items = Array.isArray(order.items) ? order.items : [];
    const createdFormatted = order.created_at || order.createdAt ? new Date(order.created_at || order.createdAt).toLocaleString('en-IN') : '—';

    const itemsRows = items.length > 0
      ? items.map(it => `
          <tr>
            <td><strong>${escapeHtml(it.name || it.product_name)}</strong><br><small style="color: var(--color-text-muted);">${escapeHtml(it.pack || '')}</small></td>
            <td>${fmt(it.price || 0)}</td>
            <td><b>${it.qty} cases</b></td>
            <td><strong>${fmt(it.total || (it.price || 0) * (it.qty || 0))}</strong></td>
          </tr>
        `).join('')
      : `<tr><td colspan="4" style="text-align: center; color: var(--color-text-muted);">No line items recorded</td></tr>`;

    orderDetailBody.innerHTML = `
      <div class="order-detail-grid">
        <div class="order-detail-box">
          <h4>Customer &amp; Shop Details</h4>
          <div><b>Shop Name:</b> ${escapeHtml(shopName)}</div>
          <div><b>Contact Person:</b> ${escapeHtml(contactPerson)}</div>
          <div><b>Mobile / WhatsApp:</b> <a href="tel:${escapeHtml(order.phone)}" style="color: var(--color-accent); font-weight: 700;">${escapeHtml(order.phone)}</a></div>
          <div><b>Full Delivery Address:</b> ${escapeHtml(order.address)}</div>
          ${order.notes ? `<div class="admin-note-pill">📝 Note: ${escapeHtml(order.notes)}</div>` : ''}
        </div>
        <div class="order-detail-box">
          <h4>Order &amp; Dispatch Details</h4>
          <div><b>Order ID:</b> <code>${escapeHtml(order.id)}</code></div>
          <div><b>Submitted On:</b> ${escapeHtml(createdFormatted)}</div>
          <div><b>Dispatch Hub:</b> ${escapeHtml(branchName)}</div>
          <div><b>Route Slot:</b> ${escapeHtml(slotLabel)}</div>
          <div><b>Payment Mode:</b> ${escapeHtml(paymentLabel)}</div>
          <div><b>Vehicle / Status:</b> ${escapeHtml(order.status_label || order.statusLabel || order.status)} (${escapeHtml(vanInfo)})</div>
        </div>
      </div>

      <div class="admin-table-wrap">
        <table class="admin-table">
          <thead>
            <tr>
              <th>Ordered Soft Drink</th>
              <th>Rate / Case</th>
              <th>Quantity</th>
              <th>Line Total</th>
            </tr>
          </thead>
          <tbody>${itemsRows}</tbody>
        </table>
      </div>

      <div class="order-summary-box">
        <div class="summary-line"><span>Total Cases:</span><strong>${totalCases} cases</strong></div>
        <div class="summary-line"><span>Subtotal:</span><span>${fmt(subtotal)}</span></div>
        ${discountAmt > 0 ? `<div class="summary-line" style="color: #16a34a;"><span>Volume Discount (${discountPct}%):</span><b>-${fmt(discountAmt)}</b></div>` : ''}
        <div class="summary-line"><span>Grand Total Payable:</span><b style="color: var(--color-primary); font-size: 1.2rem;">${fmt(grandTotal)}</b></div>
      </div>

      <div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-end;">
        <a class="btn btn--outline btn--sm" href="track.html?id=${encodeURIComponent(order.id)}">Open Live Customer Tracker ➔</a>
      </div>
    `;

    orderDetailModal.classList.add('open');
    const backdropEl = $('#backdrop');
    if (backdropEl) backdropEl.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function renderAdminOrders(filterText = '') {
    if (!adminOrdersBody) return;
    const q = filterText.toLowerCase().trim();
    const list = adminDataCache.orders.filter(o => {
      if (!q) return true;
      const itemsStr = (o.items || []).map(it => it.name || it.product_name || '').join(' ').toLowerCase();
      return (
        (o.id || '').toLowerCase().includes(q) ||
        (o.shop_name || o.shopName || '').toLowerCase().includes(q) ||
        (o.contact_person || o.contactPerson || '').toLowerCase().includes(q) ||
        (o.phone || '').toLowerCase().includes(q) ||
        (o.address || '').toLowerCase().includes(q) ||
        itemsStr.includes(q)
      );
    });

    if (list.length === 0) {
      adminOrdersBody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--color-text-muted); padding: 1.5rem;">No matching orders found.</td></tr>`;
      return;
    }

    adminOrdersBody.innerHTML = list.map(o => {
      const shopName = o.shop_name || o.shopName || '';
      const contactPerson = o.contact_person || o.contactPerson || '';
      const branchCode = (o.branch_id || o.branchId || 'pathanamthitta').toUpperCase();
      const slotLabel = o.delivery_slot_label || o.deliverySlotLabel || 'Morning Route';
      const paymentLabel = o.payment_method_label || o.paymentMethodLabel || 'COD';
      const totalCases = o.total_cases ?? o.totalCases ?? 0;
      const subtotal = o.subtotal ?? o.grand_total ?? o.grandTotal ?? 0;
      const discountAmt = o.discount_amount ?? o.discountAmount ?? 0;
      const grandTotal = o.grand_total ?? o.grandTotal ?? 0;
      const createdDate = (o.created_at || o.createdAt) ? new Date(o.created_at || o.createdAt).toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' }) : '—';
      const itemsSummary = Array.isArray(o.items) && o.items.length > 0
        ? o.items.map(it => `<div>• <b>${it.qty}×</b> ${escapeHtml(it.name || it.product_name)}</div>`).join('')
        : '<span style="color: var(--color-text-muted);">Items recorded</span>';

      return `
        <tr>
          <td>
            <strong style="font-family: monospace; font-size: 0.92rem;">${escapeHtml(o.id)}</strong>
            <div style="font-size: 0.72rem; color: var(--color-text-muted); margin-top: 2px;">${escapeHtml(createdDate)}</div>
          </td>
          <td>
            <b>${escapeHtml(shopName)}</b>
            <div style="font-size: 0.76rem; color: var(--color-ink); font-weight: 600;">👤 ${escapeHtml(contactPerson)} · <a href="tel:${escapeHtml(o.phone)}" style="color: var(--color-accent);">${escapeHtml(o.phone)}</a></div>
            <div style="font-size: 0.74rem; color: var(--color-text-muted); max-width: 240px;">📍 ${escapeHtml(o.address)}</div>
          </td>
          <td>
            <div class="admin-items-mini">${itemsSummary}</div>
            ${o.notes ? `<div class="admin-note-pill">📝 ${escapeHtml(o.notes)}</div>` : ''}
          </td>
          <td>
            <span class="tag tag--cat">${escapeHtml(branchCode)}</span>
            <div style="font-size: 0.72rem; color: var(--color-text-muted); margin-top: 4px;">🕒 ${escapeHtml(slotLabel)}</div>
          </td>
          <td>
            <b>${totalCases} cases</b>
            <div style="font-size: 0.72rem; color: var(--color-text-muted);">Sub: ${fmt(subtotal)}${discountAmt > 0 ? ` (-${fmt(discountAmt)})` : ''}</div>
            <strong style="color: var(--color-primary); font-size: 0.95rem;">${fmt(grandTotal)}</strong>
            <div style="font-size: 0.7rem; color: #3d5a57;">💳 ${escapeHtml(paymentLabel)}</div>
          </td>
          <td>
            <select class="status-select" data-order-id="${o.id}">
              <option value="placed" ${o.status === 'placed' ? 'selected' : ''}>Placed</option>
              <option value="confirmed" ${o.status === 'confirmed' ? 'selected' : ''}>Confirmed</option>
              <option value="packed" ${o.status === 'packed' ? 'selected' : ''}>Packed &amp; Chilled</option>
              <option value="out_for_delivery" ${o.status === 'out_for_delivery' ? 'selected' : ''}>Out for Delivery</option>
              <option value="delivered" ${o.status === 'delivered' ? 'selected' : ''}>Delivered</option>
              <option value="cancelled" ${o.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
            </select>
          </td>
          <td>
            <div style="display: flex; flex-direction: column; gap: 6px;">
              <button type="button" class="btn btn--primary btn--sm" data-order-details="${escapeHtml(o.id)}">Full Details</button>
              <button type="button" class="btn btn--outline btn--sm" data-quick-track="${escapeHtml(o.id)}">Track Live</button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  if (openAdminModalBtn) openAdminModalBtn.addEventListener('click', openAdminPortal);
  if (closeAdminModal) closeAdminModal.addEventListener('click', closeAdminPortal);
  if (closeOrderDetailModalBtn) closeOrderDetailModalBtn.addEventListener('click', closeOrderDetailModal);
  if (adminOrderSearch) {
    adminOrderSearch.addEventListener('input', () => renderAdminOrders(adminOrderSearch.value));
  }

  async function loadAdminData() {
    let orders = [];
    let dealers = [];
    let quotes = [];
    let metrics = { totalOrders: 0, totalCasesDispatched: 0, activeDispatches: 0, totalRevenue: 0 };

    // Fetch live metrics
    try {
      const mData = await apiRequest('/api/admin/metrics');
      if (mData && mData.metrics) {
        metrics = mData.metrics;
      }
    } catch (e) {}

    // Fetch live orders (now with items & timeline)
    try {
      const oData = await apiRequest('/api/orders');
      if (oData && Array.isArray(oData.orders)) {
        orders = oData.orders;
      }
    } catch (e) {}

    // Fetch live dealer applications
    try {
      const dData = await apiRequest('/api/dealers');
      if (dData && Array.isArray(dData.dealers)) {
        dealers = dData.dealers;
      }
    } catch (e) {}

    // Fetch live event quotes
    try {
      const qData = await apiRequest('/api/quotes');
      if (qData && Array.isArray(qData.quotes)) {
        quotes = qData.quotes;
      }
    } catch (e) {}

    // Merge with local offline fallback storage
    try {
      const localOrders = JSON.parse(localStorage.getItem('chillhub_local_orders') || '[]');
      localOrders.forEach(lo => {
        if (!orders.some(o => o.id === lo.id)) orders.unshift(lo);
      });
      const localDealers = JSON.parse(localStorage.getItem('chillhub_local_dealers') || '[]');
      localDealers.forEach(ld => dealers.unshift(ld));
      const localQuotes = JSON.parse(localStorage.getItem('chillhub_local_quotes') || '[]');
      localQuotes.forEach(lq => quotes.unshift(lq));
    } catch (e) {}

    if (orders.length === 0) {
      orders = [...SEEDED_ORDERS];
    }

    if (metrics.totalOrders === 0 && orders.length > 0) {
      metrics.totalOrders = orders.length;
      metrics.totalCasesDispatched = orders.reduce((sum, o) => sum + (o.total_cases ?? o.totalCases ?? 0), 0);
      metrics.activeDispatches = orders.filter(o => ['confirmed', 'packed', 'out_for_delivery'].includes(o.status)).length;
      metrics.totalRevenue = orders.reduce((sum, o) => sum + (o.grand_total ?? o.grandTotal ?? 0), 0);
    }

    adminDataCache = { orders, dealers, quotes, metrics };

    // Populate Metrics & Counts
    if (admTotalOrders) admTotalOrders.textContent = metrics.totalOrders;
    if (admTotalCases) admTotalCases.textContent = `${metrics.totalCasesDispatched} cs`;
    if (admActiveDispatches) admActiveDispatches.textContent = metrics.activeDispatches;
    if (admTotalRevenue) admTotalRevenue.textContent = fmt(metrics.totalRevenue);
    if (admTabOrdersCount) admTabOrdersCount.textContent = orders.length;
    if (admTabDealersCount) admTabDealersCount.textContent = dealers.length;
    if (admTabQuotesCount) admTabQuotesCount.textContent = quotes.length;

    renderAdminOrders(adminOrderSearch ? adminOrderSearch.value : '');

    // Populate Dealer Applications Table
    if (adminDealersBody) {
      if (dealers.length === 0) {
        adminDealersBody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--color-text-muted); padding: 1.5rem;">No dealership applications submitted yet.</td></tr>`;
      } else {
        adminDealersBody.innerHTML = dealers.map(d => `
          <tr>
            <td style="font-size: 0.75rem; color: var(--color-text-muted);">${new Date(d.created_at).toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' })}</td>
            <td><strong>${escapeHtml(d.name)}</strong></td>
            <td><b>${escapeHtml(d.shop_name)}</b></td>
            <td><a href="tel:${escapeHtml(d.phone)}" style="font-weight: 700; color: var(--color-accent);">${escapeHtml(d.phone)}</a></td>
            <td><span class="tag tag--cat">${escapeHtml((d.branch_id || 'pathanamthitta').toUpperCase())}</span></td>
            <td><span class="tag tag--feature">${escapeHtml((d.type || '').replace(/_/g, ' '))}</span></td>
            <td style="font-size: 0.8rem; max-width: 260px;">${escapeHtml(d.message || '—')}</td>
          </tr>
        `).join('');
      }
    }

    // Populate Event & Bulk Quotes Table
    if (adminQuotesBody) {
      if (quotes.length === 0) {
        adminQuotesBody.innerHTML = `<tr><td colspan="8" style="text-align: center; color: var(--color-text-muted); padding: 1.5rem;">No event bulk quotes submitted yet.</td></tr>`;
      } else {
        adminQuotesBody.innerHTML = quotes.map(q => `
          <tr>
            <td style="font-size: 0.75rem; color: var(--color-text-muted);">${new Date(q.created_at).toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' })}</td>
            <td><strong>${escapeHtml(q.contact_person || q.contactPerson || '—')}</strong></td>
            <td><a href="tel:${escapeHtml(q.phone)}" style="font-weight: 700; color: var(--color-accent);">${escapeHtml(q.phone || '—')}</a></td>
            <td><span class="tag tag--feature">${escapeHtml(q.event_type || q.eventType || 'event')}</span></td>
            <td><b>${q.cases_estimated || q.casesEstimated || 0} cases</b><br><small style="color: var(--color-text-muted);">${q.guest_count || q.guestCount || 0} guests</small></td>
            <td>${escapeHtml(q.delivery_date || q.deliveryDate || 'TBD')}</td>
            <td><span class="tag tag--cat">${escapeHtml((q.branch_id || q.branchId || 'pathanamthitta').toUpperCase())}</span></td>
            <td><strong style="color: var(--color-primary);">${fmt(q.estimated_total || q.estimatedTotal || 0)}</strong></td>
          </tr>
        `).join('');
      }
    }
  }

  // Export Helpers (CSV & JSON)
  function downloadBlob(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  if (exportOrdersCsvBtn) {
    exportOrdersCsvBtn.addEventListener('click', () => {
      const headers = ['Order ID', 'Created At', 'Shop Name', 'Contact Person', 'Phone', 'Address', 'Branch', 'Delivery Slot', 'Payment Method', 'Total Cases', 'Subtotal', 'Discount', 'Grand Total', 'Status', 'Ordered Items', 'Notes'];
      const escCsv = val => `"${String(val ?? '').replace(/"/g, '""')}"`;
      const rows = adminDataCache.orders.map(o => {
        const itemsText = (o.items || []).map(it => `${it.qty}x ${it.name || it.product_name} (${it.total || 0})`).join('; ');
        return [
          o.id,
          o.created_at || o.createdAt,
          o.shop_name || o.shopName,
          o.contact_person || o.contactPerson,
          o.phone,
          o.address,
          o.branch_name || o.branchName || o.branch_id || o.branchId,
          o.delivery_slot_label || o.deliverySlotLabel,
          o.payment_method_label || o.paymentMethodLabel,
          o.total_cases ?? o.totalCases,
          o.subtotal,
          o.discount_amount ?? o.discountAmount ?? 0,
          o.grand_total ?? o.grandTotal,
          o.status,
          itemsText,
          o.notes || ''
        ].map(escCsv).join(',');
      });
      downloadBlob(`chillhub-orders-${new Date().toISOString().slice(0, 10)}.csv`, [headers.map(escCsv).join(','), ...rows].join('\n'), 'text/csv;charset=utf-8');
      toast('Exported complete orders CSV!');
    });
  }

  if (exportAllJsonBtn) {
    exportAllJsonBtn.addEventListener('click', () => {
      const payload = {
        exportedAt: new Date().toISOString(),
        metrics: adminDataCache.metrics,
        orders: adminDataCache.orders,
        dealerApplications: adminDataCache.dealers,
        eventQuotes: adminDataCache.quotes
      };
      downloadBlob(`chillhub-customer-data-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
      toast('Exported complete customer & order JSON!');
    });
  }

  // Admin table event delegation for status changes, full details & quick view
  if (adminOrdersBody) {
    adminOrdersBody.addEventListener('change', async e => {
      const select = e.target.closest('.status-select');
      if (!select) return;
      const orderId = select.dataset.orderId;
      const newStatus = select.value;

      try {
        await apiRequest(`/api/orders/${orderId}/status`, {
          method: 'PATCH',
          body: JSON.stringify({ status: newStatus })
        });
        toast(`Order ${orderId} updated to ${newStatus.replace(/_/g, ' ')}`);
      } catch (err) {
        try {
          const localOrders = JSON.parse(localStorage.getItem('chillhub_local_orders') || '[]');
          const target = localOrders.find(o => o.id === orderId);
          if (target) {
            target.status = newStatus;
            localStorage.setItem('chillhub_local_orders', JSON.stringify(localOrders));
          }
        } catch (e) {}
        toast(`Updated ${orderId} to ${newStatus.replace(/_/g, ' ')} (Local)`);
      }

      if (trackInput && trackInput.value.toUpperCase() === orderId.toUpperCase()) {
        trackOrder(orderId);
      }
    });

    adminOrdersBody.addEventListener('click', e => {
      const detailsBtn = e.target.closest('[data-order-details]');
      if (detailsBtn) {
        openOrderDetailModal(detailsBtn.dataset.orderDetails);
        return;
      }

      const btn = e.target.closest('[data-quick-track]');
      if (!btn) return;
      const id = btn.dataset.quickTrack;
      closeAdminPortal();
      const trackSec = $('#track');
      if (trackSec && trackInput) {
        trackSec.scrollIntoView({ behavior: 'smooth' });
        trackInput.value = id;
        trackOrder(id);
      } else {
        window.location.href = `track.html?id=${encodeURIComponent(id)}`;
      }
    });
  }

  // --- DEALERSHIP & COOLER FORM ---
  const dealerForm = $('#dealerForm');
  const dealerFormStatus = $('#dealerFormStatus');

  if (dealerForm) {
    dealerForm.addEventListener('submit', async e => {
      e.preventDefault();
      if (dealerFormStatus) {
        dealerFormStatus.textContent = '';
        dealerFormStatus.className = 'form__status';
      }

      const fd = new FormData(dealerForm);
      const name = (fd.get('name') || '').trim();
      const shopName = (fd.get('shopName') || '').trim();
      const phone = (fd.get('phone') || '').trim();
      const branchId = fd.get('branchId') || currentBranchId;
      const type = fd.get('type') || 'visi_cooler_request';
      const message = (fd.get('message') || '').trim();

      if (!name || !shopName || !phone) {
        if (dealerFormStatus) {
          dealerFormStatus.textContent = 'Please provide your full name, shop name, and phone number.';
          dealerFormStatus.className = 'form__status err';
        }
        return;
      }

      try {
        await apiRequest('/api/dealers', {
          method: 'POST',
          body: JSON.stringify({ name, shopName, phone, branchId, type, message })
        });
        if (dealerFormStatus) {
          dealerFormStatus.textContent = '✓ Dealership request received. Our sub-district fleet manager will contact you within 24 hours.';
          dealerFormStatus.className = 'form__status ok';
        }
        dealerForm.reset();
        toast('Dealership request submitted successfully!');
      } catch (err) {
        try {
          const localDealers = JSON.parse(localStorage.getItem('chillhub_local_dealers') || '[]');
          localDealers.unshift({
            created_at: new Date().toISOString(),
            name,
            shop_name: shopName,
            phone,
            branch_id: branchId,
            type,
            message
          });
          localStorage.setItem('chillhub_local_dealers', JSON.stringify(localDealers));
        } catch (e) {}
        if (dealerFormStatus) {
          dealerFormStatus.textContent = '✓ Dealership request received (Offline mode recorded). We will contact you soon.';
          dealerFormStatus.className = 'form__status ok';
        }
        dealerForm.reset();
      }
    });
  }

  // --- EVENT & PARTY QUOTE FORM ---
  const partyForm = $('#partyForm');
  const partyFormStatus = $('#partyFormStatus');

  if (partyForm) {
    partyForm.addEventListener('submit', async e => {
      e.preventDefault();
      if (partyFormStatus) {
        partyFormStatus.textContent = '';
        partyFormStatus.className = 'form__status';
      }

      const fd = new FormData(partyForm);
      const eventType = fd.get('eventType') || 'wedding';
      const guestCount = +fd.get('guestCount') || 250;
      const casesEstimated = +fd.get('casesEstimated') || 25;
      const deliveryDate = fd.get('deliveryDate') || '';
      const branchId = fd.get('branchId') || currentBranchId;
      const contactPerson = (fd.get('contactPerson') || '').trim();
      const phone = (fd.get('phone') || '').trim();

      try {
        const res = await apiRequest('/api/quote', {
          method: 'POST',
          body: JSON.stringify({ eventType, guestCount, casesEstimated, deliveryDate, branchId, contactPerson, phone })
        });

        const b = BRANCHES.find(br => br.id === branchId) || getBranch();
        const msg = `Hi ChillHub ${b.name}, I need a bulk quote for an event (${eventType}) on ${deliveryDate}. Estimated cases: ${casesEstimated}. My name is ${contactPerson} (${phone}).`;
        const waLink = `https://wa.me/${b.waNumber}?text=${encodeURIComponent(msg)}`;

        if (partyFormStatus) {
          partyFormStatus.innerHTML = `✓ Quote generated! <a href="${waLink}" target="_blank" style="font-weight: 800; text-decoration: underline;">Open WhatsApp Quote Docket ➔</a>`;
          partyFormStatus.className = 'form__status ok';
        }
        partyForm.reset();
        toast('Event quote generated!');
      } catch (err) {
        try {
          const ratePerCase = casesEstimated >= 50 ? 640 : (casesEstimated >= 25 ? 660 : 690);
          const localQuotes = JSON.parse(localStorage.getItem('chillhub_local_quotes') || '[]');
          localQuotes.unshift({
            created_at: new Date().toISOString(),
            event_type: eventType,
            guest_count: guestCount,
            cases_estimated: casesEstimated,
            delivery_date: deliveryDate,
            branch_id: branchId,
            contact_person: contactPerson,
            phone,
            estimated_total: casesEstimated * ratePerCase
          });
          localStorage.setItem('chillhub_local_quotes', JSON.stringify(localQuotes));
        } catch (e) {}
        const b = getBranch();
        const msg = `Hi ChillHub ${b.name}, I need a bulk quote for an event (${eventType}) on ${deliveryDate}. Estimated cases: ${casesEstimated}.`;
        const waLink = `https://wa.me/${b.waNumber}?text=${encodeURIComponent(msg)}`;
        if (partyFormStatus) {
          partyFormStatus.innerHTML = `✓ <a href="${waLink}" target="_blank" style="font-weight: 800; text-decoration: underline;">Chat on WhatsApp for instant quote ➔</a>`;
          partyFormStatus.className = 'form__status ok';
        }
        partyForm.reset();
      }
    });
  }

  // --- CATALOG EVENT DELEGATION (ADD, STEPPER, FILTERS, SEARCH) ---
  const productsGrid = $('#products') || $('#productsGrid');
  if (productsGrid) {
    productsGrid.addEventListener('click', e => {
      // Add Button
      const addBtn = e.target.closest('[data-add]');
      if (addBtn) {
        const id = addBtn.dataset.add;
        const qtyWrap = addBtn.parentElement.querySelector('.qty input');
        const count = qtyWrap ? Math.max(1, Math.floor(+qtyWrap.value || 1)) : 1;
        cart.set(id, count);
        saveCart();
        updateCart(true); // Open drawer on adding
        renderProducts();
        toast('Added to wholesale order');
        return;
      }

      // Card Quantity Stepper
      const stepBtn = e.target.closest('[data-step]');
      if (stepBtn) {
        const wrap = stepBtn.parentElement;
        const input = wrap.querySelector('input');
        const id = wrap.dataset.product;
        const delta = +stepBtn.dataset.step;
        const current = Math.max(1, Math.floor(+input.value || 1));
        const next = Math.max(1, Math.min(999, current + delta));
        input.value = next;

        if (cart.has(id)) {
          cart.set(id, next);
          saveCart();
          updateCart(false);
          renderProducts();
        }
      }
    });

    productsGrid.addEventListener('change', e => {
      if (e.target.matches('.qty input')) {
        const wrap = e.target.closest('.qty');
        const id = wrap.dataset.product;
        const val = Math.max(1, Math.min(999, Math.floor(+e.target.value || 1)));
        e.target.value = val;
        if (cart.has(id)) {
          cart.set(id, val);
          saveCart();
          updateCart(false);
          renderProducts();
        }
      }
    });
  }

  // Category Filter Buttons
  const filterBtns = $$('.filters button');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      activeFilter = btn.dataset.filter || 'all';
      renderProducts();
    });
  });

  // Search input
  const searchInput = $('#search') || $('#drinkSearch');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value;
      renderProducts();
    });
  }

  // --- CART DRAWER EVENT LISTENERS ---
  const cartBtn = $('#cartBtn');
  const drawer = $('#drawer');
  const closeDrawer = $('#closeDrawer');
  const backdrop = $('#backdrop');
  const drawerItems = $('#drawerItems');
  const clearCartBtn = $('#clearCart');

  function openCartDrawer() {
    if (drawer) drawer.classList.add('open');
    if (backdrop) backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeCartDrawer() {
    if (drawer) drawer.classList.remove('open');
    if (!branchModal?.classList.contains('open') && !checkoutModal?.classList.contains('open') && !adminModal?.classList.contains('open') && !orderDetailModal?.classList.contains('open')) {
      if (backdrop) backdrop.hidden = true;
      document.body.style.overflow = '';
    }
  }

  if (cartBtn && cartBtn.tagName !== 'A') cartBtn.addEventListener('click', openCartDrawer);
  if (closeDrawer) closeDrawer.addEventListener('click', closeCartDrawer);
  if (backdrop) {
    backdrop.addEventListener('click', () => {
      closeCartDrawer();
      closeBranchModal();
      closeCheckout();
      closeSuccessModal();
      closeAdminPortal();
      closeOrderDetailModal();
    });
  }

  function handleCartContainerClick(e) {
    const rm = e.target.closest('[data-cremove]');
    if (rm) {
      cart.delete(rm.dataset.cremove);
      saveCart();
      updateCart(false);
      renderProducts();
      toast('Item removed from order list');
      return;
    }
    const s = e.target.closest('[data-cstep]');
    if (!s) return;
    const wrap = s.parentElement;
    const id = wrap.dataset.cart;
    const step = +s.dataset.cstep;
    const current = cart.get(id) || 0;
    const next = current + step;
    if (next <= 0) cart.delete(id);
    else cart.set(id, next);
    saveCart();
    updateCart(false);
    renderProducts();
  }

  function handleCartContainerChange(e) {
    const wrap = e.target.closest('[data-cart]');
    if (!wrap) return;
    const id = wrap.dataset.cart;
    const q = Math.floor(+e.target.value || 0);
    if (q <= 0) cart.delete(id);
    else cart.set(id, Math.min(999, q));
    saveCart();
    updateCart(false);
    renderProducts();
  }

  if (drawerItems) {
    drawerItems.addEventListener('click', handleCartContainerClick);
    drawerItems.addEventListener('change', handleCartContainerChange);
  }

  const cartPageItemsEl = $('#cartPageItems');
  if (cartPageItemsEl) {
    cartPageItemsEl.addEventListener('click', handleCartContainerClick);
    cartPageItemsEl.addEventListener('change', handleCartContainerChange);
  }

  const cartPageClearBtn = $('#cartPageClearBtn');
  if (cartPageClearBtn) {
    cartPageClearBtn.addEventListener('click', () => {
      if (cart.size > 0 && confirm('Are you sure you want to clear your wholesale order?')) {
        cart.clear();
        saveCart();
        updateCart(false);
        renderProducts();
        toast('Order list cleared');
      }
    });
  }

  if (clearCartBtn) {
    clearCartBtn.addEventListener('click', () => {
      if (cart.size > 0 && confirm('Are you sure you want to clear your wholesale order?')) {
        cart.clear();
        saveCart();
        updateCart(false);
        renderProducts();
        toast('Order list cleared');
      }
    });
  }

  // --- BRANCH SELECTOR MODAL ---
  const branchModal = $('#branchModal');
  const closeBranchModalBtn = $('#closeBranchModal');

  function openBranchModal() {
    if (!branchModal) return;
    branchModal.classList.add('open');
    if (backdrop) backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeBranchModal() {
    if (!branchModal) return;
    branchModal.classList.remove('open');
    if (!drawer?.classList.contains('open') && !checkoutModal?.classList.contains('open') && !adminModal?.classList.contains('open') && !orderDetailModal?.classList.contains('open')) {
      if (backdrop) backdrop.hidden = true;
      document.body.style.overflow = '';
    }
  }

  $$('[data-action="open-branch-modal"]').forEach(btn => {
    btn.addEventListener('click', openBranchModal);
  });
  if (closeBranchModalBtn) closeBranchModalBtn.addEventListener('click', closeBranchModal);

  // Render Branch Cards inside Modal
  const branchCardsContainer = $('#branchCardsContainer');
  if (branchCardsContainer) {
    branchCardsContainer.innerHTML = BRANCHES.map(b => `
      <div class="branch-card ${b.id === currentBranchId ? 'is-active' : ''}" data-branch-id="${b.id}">
        <div class="branch-card__head">
          <div>
            <span class="branch-badge">${b.badge}</span>
            <h3 class="branch-card__title">${b.name}</h3>
            <p class="branch-card__area">${b.area}</p>
          </div>
          <span class="branch-check" aria-hidden="true">✓</span>
        </div>
        <p class="branch-card__address">📍 ${b.address}</p>
        <p class="branch-card__meta">⏰ ${b.hours}</p>
        <p class="branch-card__meta">🚚 ${b.deliveryInfo}</p>
        <div class="branch-card__foot">
          <a href="tel:${b.phone.replace(/[\s-]/g, '')}" class="branch-phone">${b.phone}</a>
          <button type="button" class="btn btn-branch-select ${b.id === currentBranchId ? 'btn--outline' : 'btn--primary'} btn--sm" data-select-branch="${b.id}">
            ${b.id === currentBranchId ? '✓ Selected' : 'Select Branch'}
          </button>
        </div>
      </div>
    `).join('');

    branchCardsContainer.addEventListener('click', e => {
      const selectBtn = e.target.closest('[data-select-branch]');
      const card = e.target.closest('.branch-card');
      const bId = selectBtn ? selectBtn.dataset.selectBranch : (card ? card.dataset.branchId : null);
      if (bId) {
        setBranch(bId);
        closeBranchModal();
      }
    });
  }

  // --- QUICK TOWN SELECTOR BAR DELEGATION ---
  const townPillsContainer = $('#townPillsContainer');
  if (townPillsContainer) {
    townPillsContainer.addEventListener('click', e => {
      const pill = e.target.closest('.quick-hub-pill');
      if (pill && pill.dataset.hubId) {
        setBranch(pill.dataset.hubId);
      }
    });
  }

  // --- HUB DIRECTORY DELEGATION (routes.html) ---
  const allHubsGridEl = $('#allHubsGrid');
  if (allHubsGridEl) {
    allHubsGridEl.addEventListener('click', e => {
      const btn = e.target.closest('[data-switch-hub]');
      if (btn && btn.dataset.switchHub) {
        setBranch(btn.dataset.switchHub);
      }
    });
  }

  // --- INTERACTIVE RETAIL PROFIT & SAVINGS CALCULATOR ---
  const calcSlider = $('#calcSlider') || $('#calcCasesSlider');
  const calcCasesLabel = $('#calcCasesLabel') || $('#calcCasesVal');
  const calcProfit = $('#calcProfit') || $('#calcMonthlyVal');
  const calcBreakdown = $('#calcBreakdown');
  const calcTierBadge = $('#calcTierBadge') || $('#calcDiscountTier');
  const calcPerksList = $('#calcPerksList');
  const calcOrderBtn = $('#calcOrderBtn');
  const calcWaBtn = $('#calcWaBtn');
  const planEventBtn = $('#planEventBtn');

  function updateCalculator() {
    if (!calcSlider) return;
    const weeklyCases = +calcSlider.value;
    if (calcCasesLabel) calcCasesLabel.textContent = `${weeklyCases} cases / week`;

    const monthlyCases = weeklyCases * 4;
    let marginPerCase = 180;
    let tierLabel = 'Standard Route Rate (5+ cases)';
    let perksHtml = `
      <li>✓ Standard wholesale distributor case rate</li>
      <li>✓ Free morning door delivery on route</li>
      <li>✓ 100% instant bottle breakage replacement</li>
      <li>✓ Mix any soft drink brands in every case</li>
    `;

    if (weeklyCases >= 50) {
      marginPerCase = 215;
      tierLabel = '★ 5% Super Bulk / Event Tier Unlocked';
      perksHtml = `
        <li>✓ Extra 5% wholesale bulk case rebate</li>
        <li>✓ Free double-door commercial visi-cooler</li>
        <li>✓ 14-day revolving credit line</li>
        <li>✓ Dedicated festival / catering delivery van</li>
      `;
    } else if (weeklyCases >= 20) {
      marginPerCase = 195;
      tierLabel = '★ 3% Bulk Tier Unlocked';
      perksHtml = `
        <li>✓ Extra 3–5% bulk case discount</li>
        <li>✓ Free single-door visi-cooler eligibility</li>
        <li>✓ Priority 2-hour morning dispatch</li>
        <li>✓ Weekly credit settlement terms</li>
      `;
    }

    const estimatedMonthlyProfit = monthlyCases * marginPerCase;
    if (calcProfit) calcProfit.textContent = fmt(estimatedMonthlyProfit);
    if (calcBreakdown) calcBreakdown.textContent = `Based on ₹${marginPerCase} retail margin per case across ${monthlyCases} cases / month`;
    if (calcTierBadge) calcTierBadge.textContent = tierLabel;
    if (calcPerksList) calcPerksList.innerHTML = perksHtml;

    if (calcWaBtn) {
      const b = getBranch();
      const msg = `Hi ChillHub ${b.name}, my shop sells ~${weeklyCases} cases/week. I want to unlock the ${tierLabel} wholesale rate and free delivery perks.`;
      calcWaBtn.href = `https://wa.me/${b.waNumber}?text=${encodeURIComponent(msg)}`;
    }
  }

  if (calcSlider) {
    calcSlider.addEventListener('input', updateCalculator);
    updateCalculator();
  }
  if (calcOrderBtn) {
    calcOrderBtn.addEventListener('click', () => {
      window.location.href = 'catalog.html';
    });
  }
  if (planEventBtn) {
    planEventBtn.addEventListener('click', () => {
      window.location.href = 'dealership.html#event-quote';
    });
  }

  // --- MOBILE HAMBURGER MENU ---
  const menuBtn = $('#menuBtn');
  const nav = $('#nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --- KEYBOARD ESCAPE LISTENER FOR ACCESSIBILITY ---
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeCartDrawer();
      closeBranchModal();
      closeCheckout();
      closeSuccessModal();
      closeAdminPortal();
      closeOrderDetailModal();
    }
  });

  // --- INTERSECTION OBSERVER REVEAL ---
  if ('IntersectionObserver' in window) {
    const revealEls = $$('.reveal, .section__head, .cat, .tier, .quotes figure, .routes, .steps li, .branch-card');
    revealEls.forEach(el => el.classList.add('reveal'));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(el => observer.observe(el));
  }

  // Header shadow on scroll
  const header = $('.header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('is-scrolled', window.scrollY > 20);
    }, { passive: true });
  }

  // --- INITIALIZATION ---
  async function checkBackendHealth() {
    try {
      const data = await apiRequest('/api/health');
      const footerDbBadge = $('#footerDbBadge');
      if (footerDbBadge && data && data.status === 'online') {
        footerDbBadge.innerHTML = `<span class="live-dot" style="background: #16a34a; box-shadow: 0 0 8px #16a34a;"></span> SQLite Database: Connected (${data.database})`;
        footerDbBadge.style.borderColor = '#86efac';
        footerDbBadge.style.background = '#f0fdf4';
        footerDbBadge.style.color = '#15803d';
      }
    } catch (e) {
      const footerDbBadge = $('#footerDbBadge');
      if (footerDbBadge) {
        footerDbBadge.innerHTML = `<span class="live-dot" style="background: #eab308; box-shadow: 0 0 6px #eab308;"></span> Client Database: Local Offline Storage`;
        footerDbBadge.style.borderColor = '#fde047';
        footerDbBadge.style.background = '#fefce8';
        footerDbBadge.style.color = '#854d0e';
      }
    }
  }

  // Read deep-link URL params for sub-pages (catalog.html?cat=..., track.html?id=...)
  const urlParams = new URLSearchParams(window.location.search);
  const paramCat = urlParams.get('cat');
  if (paramCat && filterBtns.length) {
    const matchBtn = Array.from(filterBtns).find(b => b.dataset.filter === paramCat);
    if (matchBtn) {
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      matchBtn.classList.add('active');
      matchBtn.setAttribute('aria-selected', 'true');
      activeFilter = paramCat;
    }
  }

  renderBranchUI();
  loadProductsFromBackend();
  checkBackendHealth();
  updateCart(false);

  const paramOrderId = urlParams.get('id');
  if (paramOrderId && trackInput && trackResult) {
    trackInput.value = paramOrderId;
    trackOrder(paramOrderId);
  }

  // Auto-load Admin Portal data when viewing standalone admin.html
  if ($('#adminOrdersBody') && !$('#adminModal')) {
    loadAdminData();
  }

  // Expose global for debugging
  window.ChillHub = {
    setBranch,
    getBranch,
    BRANCHES,
    products,
    cart,
    trackOrder,
    openCheckout,
    openAdminPortal,
    loadAdminData
  };
})();
