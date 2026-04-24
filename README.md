# RouterPower Backup — E-Commerce Platform

Full-stack e-commerce platform for selling router power backup solutions.

## Tech Stack

| Layer     | Technology |
|-----------|-----------|
| Frontend  | Vue 3.5, Vite 6, Pinia, Vue Router 4, TailwindCSS 3 |
| Backend   | Next.js 15, Prisma 6, PostgreSQL |
| Auth      | JWT, bcrypt, email verification |
| Email     | Nodemailer (SMTP) |

---

## Project Structure

```
asimatics/
├── frontend/   Vue.js 3 SPA (port 3000)
└── backend/    Next.js 15 API (port 4000)
```

---

## Quick Start

### 1. Backend Setup

```bash
cd backend
cp .env.example .env
# Edit .env with your DATABASE_URL, JWT_SECRET, SMTP credentials

npm install
npx prisma generate
npx prisma db push
node prisma/seed.js      # Seeds categories, products, admin user

npm run dev              # Starts on http://localhost:4000
```

**Default admin:** `admin@powerbackup.com` / `Admin@123`

### 2. Frontend Setup

```bash
cd frontend
cp .env.example .env
# VITE_API_URL=http://localhost:4000

npm install
npm run dev              # Starts on http://localhost:3000
```

---

## Features

### Buyer Panel
- Register with email verification
- Login / Logout / Change Password / Forgot Password
- Browse products by category with search
- Product detail with specs
- Cart with persistent storage
- Checkout with shipping & billing address management
- Order placement with confirmation email
- Order history & detail view
- Profile management
- Address book (add / edit / delete / default)

### Admin Panel
- Dashboard with stats (users, orders, revenue, products)
- Product management (CRUD, activate/deactivate)
- Order management (update status, mark paid)
- User management (verify, promote to admin)

### SEO
- `@vueuse/head` meta tag management on all pages
- Semantic HTML, descriptive titles, og:tags in `index.html`
- Sitemap-friendly URL structure

---

## Environment Variables

### Backend (`.env`)
```env
DATABASE_URL="postgresql://user:password@localhost:5432/routerbackup"
JWT_SECRET="your-secret"
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_SECURE="false"
SMTP_USER="your@email.com"
SMTP_PASS="your-app-password"
SMTP_FROM="RouterPower Backup <no-reply@routerpower.com>"
FRONTEND_URL="http://localhost:3000"
```

### Frontend (`.env`)
```env
VITE_API_URL=http://localhost:4000
```

---

## Emails Sent
1. **Verification email** — on registration
2. **Password reset email** — on forgot password
3. **Order confirmation email** — on successful order

---

## API Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/auth/register` | — | Register |
| POST | `/api/auth/login` | — | Login |
| GET  | `/api/auth/verify-email?token=` | — | Verify email |
| POST | `/api/auth/forgot-password` | — | Send reset email |
| POST | `/api/auth/reset-password` | — | Reset password |
| PUT  | `/api/auth/change-password` | User | Change password |
| GET  | `/api/products` | — | List products |
| GET  | `/api/products/:slug` | — | Product detail |
| GET  | `/api/categories` | — | List categories |
| GET  | `/api/orders` | User | My orders |
| POST | `/api/orders` | User | Place order |
| GET  | `/api/orders/:id` | User | Order detail |
| GET/PUT | `/api/user/profile` | User | Profile |
| GET/POST | `/api/user/addresses` | User | Addresses |
| PUT/DELETE | `/api/user/addresses/:id` | User | Address CRUD |
| GET  | `/api/admin/stats` | Admin | Dashboard stats |
| GET/POST | `/api/admin/products` | Admin | Product management |
| PUT  | `/api/admin/products/:id` | Admin | Update product |
| GET  | `/api/admin/orders` | Admin | All orders |
| GET/PUT | `/api/admin/orders/:id` | Admin | Order detail/update |
| GET  | `/api/admin/users` | Admin | All users |
| PUT  | `/api/admin/users/:id` | Admin | Update user role |
