"use client";

import { useRouter } from "next/navigation";

const shopLinks = [
  { label: "All Products", path: "/product/listing/all-products" },
  { label: "Men", path: "/product/listing/men" },
  { label: "Women", path: "/product/listing/women" },
  { label: "Kids", path: "/product/listing/kids" },
];

const accountLinks = [
  { label: "Login", path: "/login" },
  { label: "Register", path: "/register" },
  { label: "My Account", path: "/account" },
  { label: "Orders", path: "/orders" },
];

export default function Footer() {
  const router = useRouter();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-gray-200 bg-white">
      <div className="max-w-screen-xl mx-auto px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <span className="text-2xl font-semibold tracking-tight">
              Ecommercery
            </span>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-gray-500">
              A modern fashion storefront. Thoughtfully built, comfortably
              worn — the good stuff, delivered.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-gray-900">
              Shop
            </p>
            <ul className="mt-4 space-y-2">
              {shopLinks.map((item) => (
                <li key={item.path}>
                  <button
                    onClick={() => router.push(item.path)}
                    className="text-sm text-gray-500 transition hover:text-black"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-gray-900">
              Account
            </p>
            <ul className="mt-4 space-y-2">
              {accountLinks.map((item) => (
                <li key={item.path}>
                  <button
                    onClick={() => router.push(item.path)}
                    className="text-sm text-gray-500 transition hover:text-black"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-gray-900">
              Stay in the loop
            </p>
            <p className="mt-4 text-sm text-gray-500">
              New drops, fresh fits and the occasional pun.
            </p>
            <form
              className="mt-4 flex"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                required
                placeholder="you@example.com"
                aria-label="Email address"
                className="w-full min-w-0 border border-gray-300 px-3 py-2 text-sm outline-none focus:border-black"
              />
              <button
                type="submit"
                className="whitespace-nowrap bg-black px-4 py-2 text-xs font-medium uppercase tracking-wide text-white"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-100 pt-6 text-center text-xs text-gray-400">
          © {year} Ecommercery. Built with Next.js. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
