
const express = require("express");
const path = require("path");

const HOST = "127.0.0.1";

// Sample product catalogue
const products = [
  { id: 1, name: "Wireless Headphones", category: "Electronics", price: 2499 },
  { id: 2, name: "Mechanical Keyboard", category: "Electronics", price: 3499 },
  { id: 3, name: "Smart Watch", category: "Accessories", price: 1999 },
  { id: 4, name: "Laptop Backpack", category: "Accessories", price: 1299 },
  { id: 5, name: "Bluetooth Speaker", category: "Electronics", price: 1599 },
  { id: 6, name: "Gaming Mouse", category: "Electronics", price: 899 }
];

// ========================================
// SERVICE 1: STOREFRONT - PORT 3000
// ========================================

const store = express();

store.use(express.json());
store.use(express.urlencoded({ extended: true }));

store.use(express.static(path.join(__dirname, "public")));

store.get("/health", (req, res) => {
  res.json({
    service: "NovaStore",
    status: "online"
  });
});

// Controlled reflected HTML injection exercise.
// Only use harmless test input in this isolated lab.
store.get("/search", (req, res) => {
  const query = String(req.query.q || "");

  res.send(`
    <!DOCTYPE html>
    <html>
      <head><title>NovaStore Search</title></head>
      <body>
        <h1>Search Results</h1>
        <p>You searched for: ${query}</p>
        <a href="/">Back to Store</a>
      </body>
    </html>
  `);
});

// ========================================
// SERVICE 2: REST API - PORT 3001
// ========================================

const api = express();

api.use(express.json());

// Intentionally permissive CORS for scanner testing.
api.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

api.get("/api/products", (req, res) => {
  res.json({
    count: products.length,
    products
  });
});

api.get("/api/products/:id", (req, res) => {
  const product = products.find(
    item => item.id === Number(req.params.id)
  );

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  res.json(product);
});

// Deliberate non-secret information disclosure exercise.
api.get("/api/debug", (req, res) => {
  res.json({
    application: "NovaStore",
    version: "1.0.0",
    environment: "development",
    runtime: process.version,
    platform: process.platform,
    routes: [
      "/api/products",
      "/api/products/:id",
      "/api/debug"
    ]
  });
});

api.get("/health", (req, res) => {
  res.json({ service: "NovaStore API", status: "online" });
});

// ========================================
// SERVICE 3: ADMIN TRAINING - PORT 8080
// ========================================

const admin = express();

admin.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>NovaStore Admin Training</title>
      </head>
      <body>
        <h1>NovaStore Admin Training Portal</h1>
        <p>Local security testing environment.</p>
        <p>Authentication is intentionally disabled for this exercise.</p>
        <a href="/admin/status">View Admin Status</a>
      </body>
    </html>
  `);
});

admin.get("/admin/status", (req, res) => {
  res.json({
    service: "Admin Training",
    status: "online",
    authentication: "disabled",
    environment: "local-lab"
  });
});

// ========================================
// START ALL SERVICES
// ========================================

store.listen(3000, HOST, () => {
  console.log(`NovaStore: http://${HOST}:3000`);
});

api.listen(3001, HOST, () => {
  console.log(`NovaStore API: http://${HOST}:3001`);
});

admin.listen(8080, HOST, () => {
  console.log(`Admin Training: http://${HOST}:8080`);
});
