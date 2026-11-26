# Week 5 Day 6 & Day 7 — Mini Project: Product Management API

Complete Express.js REST API implementing all core CRUD endpoints and optional add-ons:
- **Modular Structure**: `server.js`, `.env`, `routes/productRoutes.js`, `controllers/productController.js`, and `data/products.js`.
- **CRUD Endpoints**:
  - `GET /api/products` — Get all products (`200`)
  - `GET /api/products/search?name=lap` — Search products by name (Optional Add-On #1)
  - `GET /api/products/:id` — Get a product by ID (`200` / `404`)
  - `POST /api/products` — Add a new product with positive price validation (`201` / `400`, Optional Add-On #2)
  - `PUT /api/products/:id` — Update an existing product (`200` / `400` / `404`)
  - `DELETE /api/products/:id` — Delete a product (`200` / `404`)
- **Postman Collection (`postman_collection.json`)**: Pre-configured requests for testing all endpoints.

## Setup & Run
```bash
npm install
npm start
# Or with auto-reload:
npm run dev
```
