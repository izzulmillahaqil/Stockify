# Stockify

Stockify is an inventory management workspace for small businesses and retail teams. It centralizes product and category records, stock movements, low stock alerts, live inventory reporting, and role-aware access.

## Problem and objectives

Manual stock records can drift from actual availability, obscure movement history, and make replenishment reactive. Stockify provides an auditable source of truth, prevents stock from going negative, and surfaces inventory status from MySQL data.

## Features implemented

- JWT login, bcrypt password verification, protected API, ADMIN/STAFF backend authorization, login rate limiting.
- Product and category management. Product removal archives records to preserve movement history; used categories cannot be deleted.
- Transactional stock in/out. Product locking protects concurrent writes; movement and activity records are committed atomically.
- Database-backed summary, movement charts, category distribution, recent activity, top stock, and low stock alerts.
- Inventory and movement report filters with CSV export in the browser.
- Admin user creation and activation, without returning password hashes.
- User profile display name settings.
- Responsive React workspace, loading/error/empty states, and confirmation before archiving.

## Stack and architecture

- Frontend: React 18, Vite, React Router, Axios, Recharts, Lucide, Tailwind CSS setup.
- Backend: Node.js ES modules, Express REST API, mysql2, JWT, bcryptjs, express-validator.
- Database: MySQL 8 schema in `database/schema.sql`; normalized users, categories, products, stock transactions, activity logs.
- Backend layering: route handlers, authentication middleware, stock business service, database pool, centralized errors.

## Setup

Requirements: Node.js 20+, npm, MySQL 8.

1. Create the database: `mysql -u root -p < database/schema.sql`.
2. Copy `backend/.env.example` to `backend/.env`; set database values and a long random `JWT_SECRET`.
3. Copy `frontend/.env.example` to `frontend/.env` if the API URL differs.
4. Install dependencies: `npm install`, `npm --prefix backend install`, `npm --prefix frontend install`.
5. Create the first admin using the safe seeder below, then start: `npm run dev`.
6. Frontend: `http://localhost:5173`; API: `http://localhost:4000/api/v1/health`.

## First admin

No default credentials are seeded. After setting up MySQL and backend environment, run `npm --prefix backend run seed:admin` and provide `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` as environment values. The seeder hashes the password and refuses a weak password. Never commit `.env` files.

## API and database

See [docs/API.md](docs/API.md) for endpoint groups and request format. Run the schema before starting the API. Sample catalog records are included; no fake transaction analytics are seeded. Stock summary and charts are computed from stored products and movement records.

## Tests

Run `npm test` for backend business validation tests. `npm run build` builds the Vite frontend. API and full database workflows require a configured MySQL instance; test login, roles, CRUD, stock contention, filtering, and reports against a disposable database before production deployment.

## Screenshots

Add deployment screenshots here after running the application against a configured database.

## Known gaps and future work

- Add a database-backed refresh/revocation strategy for immediate JWT logout and deactivation invalidation.
- Expand automated integration tests for MySQL transactions and role behavior.
- Add dedicated product detail/history pages, UI pagination, category and product report filters, and staff profile password changes.
- Add user edit and role-change controls in the user management screen (the API update endpoint exists).
- Add migrations, password reset, audit retention policy, and deployment/observability configuration.

## Developer and license

Developer: Stockify project team. License: MIT (see `LICENSE`).
