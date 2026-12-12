# Stockify API

Base URL: `http://localhost:4000/api/v1`. Except login and health, routes require `Authorization: Bearer <JWT>`. JSON responses use `{ "success": true, "data": ... }`; errors use `{ "success": false, "error": "..." }`.

| Method | Path | Access | Purpose |
|---|---|---|---|
| GET | `/health` | Public | API health |
| POST | `/auth/login` | Public, rate limited | Exchange email/password for JWT |
| POST | `/auth/logout` | Authenticated | Client-side token logout acknowledgement |
| GET | `/auth/me` | Authenticated | Current account |
| GET, POST | `/categories` | Auth, POST admin | List/search, create |
| PUT, DELETE | `/categories/:id` | Admin | Update; delete only when unused |
| GET, POST | `/products` | Auth, POST admin | Search/filter/paginate; create |
| GET, PUT, DELETE | `/products/:id` | Auth, mutations admin | Detail/update/archive |
| GET | `/products/low-stock` | Auth | Current low stock |
| GET, POST | `/stock-transactions` | Auth | Filter history; record stock movement |
| GET | `/stock-transactions/:id` | Auth | Movement detail |
| GET | `/dashboard/summary`, `/dashboard/analytics`, `/dashboard/recent-transactions` | Auth | Live dashboard queries |
| GET | `/reports/inventory`, `/reports/transactions` | Auth | Live report rows; supports category/type/from/to filters |
| GET, POST | `/users` | Admin | List users without password hashes; create user |
| PUT, PATCH | `/users/:id`, `/users/:id/status` | Admin | Update account / active status |
| PUT | `/profile` | Auth | Update own display name |

Stock POST example: `{ "product_id": 1, "type": "STOCK_IN", "quantity": 8, "notes": "Supplier delivery", "transactionDate": "2026-12-12T09:00:00" }`. STOCK_OUT uses the same shape. Product stock and its immutable movement record are written in one InnoDB transaction; the product row is locked to serialize concurrent changes.
