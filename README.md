<h1 align="center">🛍️ Ecommercery</h1>

<p align="center">
  <strong>A full-stack fashion storefront — browse, cart, and check out securely, with a complete admin back office baked in.</strong>
</p>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-13_App_Router-000000?logo=next.js&logoColor=white" />
  <img alt="React" src="https://img.shields.io/badge/React-18-20232A?logo=react&logoColor=61DAFB" />
  <img alt="MongoDB" src="https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white" />
  <img alt="Stripe" src="https://img.shields.io/badge/Stripe-Checkout-635BFF?logo=stripe&logoColor=white" />
  <img alt="Firebase" src="https://img.shields.io/badge/Firebase-Storage-FFCA28?logo=firebase&logoColor=black" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white" />
  <img alt="License" src="https://img.shields.io/badge/License-MIT-blue" />
</p>

<p align="center">
  <img src="assets/demo.gif" alt="Ecommercery walkthrough" width="100%" />
  <br />
  <sub><em>Replace <code>assets/demo.gif</code> with a short screen recording of the shopping flow.</em></sub>
</p>

<p align="center">
  <img src="docs/media/home.png" alt="Ecommercery home page" width="100%" />
</p>

---

## Overview

**Ecommercery** is a modern e-commerce application built entirely on **Next.js 13 (App Router)**.
The storefront and the backend live in a single codebase: server components render product
pages, route handlers power the API, and everything is wired to **MongoDB**, **Stripe**, and
**Firebase**. Shoppers can register, browse by category, manage a cart, and pay through a real
Stripe Checkout session — while admins get a full product-and-order management view.

> **Live demo — deploying soon.** The storefront is fully runnable locally today; follow the
> [Quickstart](#-quickstart) and you'll be shopping in minutes.

---

## ✨ Features

- **App Router architecture** — Next.js 13 server components for product pages and API route
  handlers for the backend, all in one project.
- **Auth that actually auths** — register / login with hashed passwords (`bcryptjs`) and
  **JWT** sessions stored in cookies, guarded by middleware. Role-aware (customer vs. admin).
- **Storefront** — hero, seasonal sale row, shop-by-category grid, and dedicated listings for
  **Men / Women / Kids** plus an all-products view with live search and sorting.
- **Cart & checkout** — add-to-cart, a slide-in cart modal, and a real **Stripe Checkout**
  session for payment.
- **Account & orders** — save shipping addresses, view order history and per-order details.
- **Admin back office** — add, edit, and delete products with **Firebase**-backed image
  uploads, and manage incoming orders.
- **Input validation** — request payloads validated with **Joi** before they touch the DB.
- **Built-in A/B testing** — a tiny, dependency-free experiment harness with deterministic
  variant assignment and an event hook. See [`docs/ab-testing.md`](docs/ab-testing.md).
- **Responsive by default** — mobile-friendly layout with a collapsible nav.
- **Config by environment** — every secret (Mongo, JWT, Stripe, Firebase) is read from env
  vars, so nothing sensitive lives in the repo.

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

## 🚀 Quickstart

Every step from zero — no assumptions.

### 1. Prerequisites

- **Node.js 18 or newer** — check with `node -v` ([download](https://nodejs.org/)).
- **npm** (ships with Node) — check with `npm -v`.
- A **MongoDB** database — a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster is the
  easiest, or a local `mongod`.
- *(Optional, for full checkout + uploads)* a **Stripe** account and a **Firebase** project.

### 2. Clone and install

```bash
git clone https://github.com/waleedsworld/NextJS-Ecommerce-2023.git
cd NextJS-Ecommerce-2023
npm install
```

### 3. Configure your environment

Copy the example env file and fill in your own values:

```bash
cp .env.example .env.local
```

At minimum, set:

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

## 🛒 Using the app

1. **Register** an account (pick the `admin` role if you want to manage products).
2. As an **admin**, head to **Admin View → Add New Product** to stock the store — images upload
   to Firebase Storage.
3. As a **customer**, browse categories, add items to your cart, and check out via Stripe.
4. Review your purchases under **Account → Orders**.

---

## 🏛️ Architecture

Ecommercery is a single Next.js project where the App Router serves both the UI and the API.
Pages render with server components; each feature has a thin client-side **service** that calls
its matching **route handler**, which validates input with Joi, checks the JWT via middleware,
and reads/writes MongoDB through Mongoose models.

```
Browser ──► App Router page (server/client component)
                │
                ├─ services/*  ──► /app/api/* route handler
                │                        │
                │                        ├─ middleware  (JWT auth guard)
                │                        ├─ Joi         (payload validation)
                │                        └─ Mongoose    (MongoDB models)
                │
                ├─ Stripe Checkout  (hosted payment session)
                └─ Firebase Storage (product image uploads)
```

### Project structure

```
src/
├── app/                # App Router pages + API route handlers
│   ├── api/            # Backend: auth, cart, orders, admin, stripe…
│   ├── admin-view/     # Product & order management
│   ├── product/        # Details + category listings (men/women/kids/all)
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

Released under the **MIT License** — for learning and portfolio use. Fork it, remix it, make it
yours. 💛
