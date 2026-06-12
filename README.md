# 🛍️ Ecommercery — a modern fashion storefront

A full-stack e-commerce app built with **Next.js 13 (App Router)**, **MongoDB**,
**Stripe** and **Firebase**. Browse the collection, drop things in your cart,
create an account, and check out securely — plus a full **admin view** for
managing products and orders. Comfortably built, thoughtfully worn. 🧵

> **Live demo — deploying soon.** (The storefront is fully runnable locally today —
> follow the guide below and you'll be shopping in minutes.)

<p align="center">
  <img src="docs/media/home.png" alt="Ecommercery home page" width="100%" />
</p>

---

## ✨ Features

- **App Router architecture** — Next.js 13 with server components for product
  pages and API route handlers for the backend, all in one codebase.
- **Auth that actually auths** — register / login with hashed passwords
  (`bcryptjs`) and **JWT** sessions stored in cookies. Role-aware, too.
- **Storefront** — hero, seasonal sale row, shop-by-category grid, and category
  listings for Men / Women / Kids.
- **Cart & checkout** — add-to-cart, a slide-in cart modal, and a real
  **Stripe Checkout** session for payment.
- **Account & orders** — save addresses, view your order history and per-order
  details.
- **Admin view** — add, edit and delete products (with **Firebase** image
  upload), and manage incoming orders.
- **Mobile-friendly** — responsive layout with a collapsible mobile nav.
- **Config by environment** — every secret (Mongo, JWT, Stripe, Firebase) is
  read from env vars, so nothing sensitive lives in the repo.
- **Built-in A/B testing** — a tiny, dependency-free experiment harness with
  deterministic variant assignment and an event hook. See
  [`docs/ab-testing.md`](docs/ab-testing.md).

<p align="center">
  <img src="docs/media/login.png" alt="Login page" width="49%" />
  <img src="docs/media/register.png" alt="Register page" width="49%" />
</p>

---

## 🧰 Tech stack

| Layer      | Tech                                              |
| ---------- | ------------------------------------------------- |
| Framework  | Next.js 13 (App Router), React 18                 |
| Styling    | Tailwind CSS                                       |
| Database   | MongoDB + Mongoose                                 |
| Auth       | JSON Web Tokens, bcryptjs, js-cookie              |
| Payments   | Stripe Checkout                                    |
| Uploads    | Firebase Storage                                   |
| Validation | Joi                                               |
| UI bits    | Headless UI, react-toastify, react-spinners       |

---

## 🚀 Getting started (beginner-friendly)

No assumptions — here's every step from zero.

### 1. Prerequisites

You'll need these installed first:

- **Node.js 18 or newer** — check with `node -v`. Grab it from
  [nodejs.org](https://nodejs.org/) if you don't have it.
- **npm** (ships with Node) — check with `npm -v`.
- A **MongoDB** database — the easiest is a free
  [MongoDB Atlas](https://www.mongodb.com/atlas) cluster, or a local `mongod`.
- *(Optional, for full checkout + uploads)* a **Stripe** account and a
  **Firebase** project.

### 2. Clone and install

```bash
git clone https://github.com/waleedsworld/NextJS-Ecommerce-2023.git
cd NextJS-Ecommerce-2023
npm install
```

### 3. Set up your environment

Copy the example env file and fill in your own values:

```bash
cp .env.example .env.local
```

Then open `.env.local` and set at minimum:

```bash
MONGODB_URI="your-mongodb-connection-string"
JWT_SECRET="any-long-random-string"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
# Stripe + Firebase are optional for browsing, required for checkout/uploads
```

> 💡 `.env.local` is git-ignored, so your secrets stay on your machine.

### 4. Run it

```bash
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** and start shopping. 🎉
The page hot-reloads as you edit.

### 5. Build for production

```bash
npm run build
npm run start
```

---

## 🗂️ Project structure

```
src/
├── app/                # App Router pages + API route handlers
│   ├── api/            # Backend: auth, cart, orders, admin, stripe…
│   ├── admin-view/     # Product & order management
│   ├── product/        # Details + category listings
│   ├── cart/ checkout/ # Shopping flow
│   └── login/ register/ account/ orders/
├── components/         # Navbar, Footer, cart modal, forms, listings…
├── context/            # Global React context (auth, cart, ui state)
├── database/           # Mongoose connection helper
├── middleware/         # JWT auth guard for API routes
├── models/             # Mongoose schemas (user, product, cart, order, address)
├── services/           # Client/server fetch helpers per feature
└── utils/              # Shared config, form definitions, helpers
```

---

## 🛒 Using the app

1. **Register** an account (pick the `admin` role if you want to manage products).
2. As an **admin**, head to **Admin View → Add New Product** to stock the store.
3. As a **customer**, browse categories, add items to your cart, and check out
   via Stripe.
4. Review your purchases under **Account → Orders**.

---

## 🧑‍💻 Scripts

| Command         | What it does                          |
| --------------- | ------------------------------------- |
| `npm run dev`   | Start the dev server (hot reload)     |
| `npm run build` | Production build                      |
| `npm run start` | Serve the production build            |
| `npm run lint`  | Lint with Next.js's ESLint config     |

---

## 📸 More screenshots

<p align="center">
  <img src="docs/media/home-mobile.png" alt="Mobile home" width="32%" />
  <img src="docs/media/cart.png" alt="Cart" width="49%" />
</p>

---

## 📝 License

Released for learning and portfolio use. Fork it, remix it, make it yours. 💛
