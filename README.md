# Supplier Management System API

Node.js, Express, and MongoDB backend with JWT authentication and CRUD endpoints for Suppliers and Products.

## Setup
1. Install dependencies: `npm install`
2. Configure `.env` with `PORT`, `MONGO_URI`, and `JWT_SECRET`.
3. Start the server: `npm start`

## API Endpoints
- `POST /api/auth/register` — Register a user
- `POST /api/auth/login` — Login and get JWT token
- `GET / POST /api/suppliers` — List or create suppliers (Bearer token)
- `GET / PUT / DELETE /api/suppliers/:id` — Manage single supplier (Bearer token)
- `GET / POST /api/products` — List or create products (Bearer token)
- `GET / PUT / DELETE /api/products/:id` — Manage single product (Bearer token)
