"use client";

import { useRouter } from "next/navigation";
import ProductButton from "./ProductButtons";
import ProductTile from "./ProductTile";
import { useEffect, useMemo, useState } from "react";
import Notification from "../Notification";

// Sorting options exposed in the listing toolbar. Each option maps to a sort
// strategy applied client-side, so the same select can drive several orderings.
// The "effective price" (price after priceDrop) is used when a product is on
// sale so ordering reflects what the customer actually pays.
const sortOptions = [
  { id: "featured", label: "Featured" },
  { id: "priceLowToHigh", label: "Price: Low to High" },
  { id: "priceHighToLow", label: "Price: High to Low" },
  { id: "nameAToZ", label: "Name: A to Z" },
];

function getEffectivePrice(item) {
  if (item.onSale === "yes") {
    return item.price - item.price * (item.priceDrop / 100);
  }
  return item.price;
}

export default function CommonListing({ data }) {
  const router = useRouter();

  // Client-side search + sort state. This keeps the feature self-contained:
  // the server still ships the full product list, we only refine what is shown.
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  useEffect(() => {
    router.refresh();
  }, []);

  const visibleProducts = useMemo(() => {
    const source = Array.isArray(data) ? data : [];

    const term = searchTerm.trim().toLowerCase();
    const filtered = term
      ? source.filter((item) =>
          `${item.name || ""} ${item.description || ""}`
            .toLowerCase()
            .includes(term)
        )
      : source;

    // Copy before sorting so we never mutate the prop coming from the server.
    const sorted = [...filtered];
    switch (sortBy) {
      case "priceLowToHigh":
        sorted.sort((a, b) => getEffectivePrice(a) - getEffectivePrice(b));
        break;
      case "priceHighToLow":
        sorted.sort((a, b) => getEffectivePrice(b) - getEffectivePrice(a));
        break;
      case "nameAToZ":
        sorted.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
        break;
      default:
        break;
    }

    return sorted;
  }, [data, searchTerm, sortBy]);

  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
        {/* Listing toolbar: live text search + price/name sorting. */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <input
            type="text"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search products..."
            aria-label="Search products"
            className="w-full border border-gray-300 px-4 py-3 text-sm outline-none focus:border-gray-900 sm:max-w-xs"
          />
          <div className="flex items-center gap-3">
            <label
              htmlFor="sort-products"
              className="text-xs font-medium uppercase tracking-wide text-gray-500"
            >
              Sort by
            </label>
            <select
              id="sort-products"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="border border-gray-300 px-4 py-3 text-sm outline-none focus:border-gray-900"
            >
              {sortOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <p className="mt-4 text-xs font-medium uppercase tracking-wide text-gray-400">
          {visibleProducts.length}{" "}
          {visibleProducts.length === 1 ? "product" : "products"}
        </p>
        {visibleProducts.length ? (
          <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-4 lg:mt-16">
            {visibleProducts.map((item) => (
              <article
                className="group relative flex flex-col overflow-hidden border cursor-pointer"
                key={item._id}
              >
                <ProductTile item={item} />
                <ProductButton item={item} />
              </article>
            ))}
          </div>
        ) : (
          // Empty state so a no-match search never leaves a blank page.
          <div className="mt-10 flex flex-col items-center justify-center gap-3 py-20 text-center">
            <h2 className="text-xl font-semibold text-gray-900">
              No products found
            </h2>
            <p className="max-w-md text-sm text-gray-500">
              {searchTerm.trim()
                ? "No products match your search. Try a different keyword."
                : "There is nothing to show here just yet. Please check back soon — fresh drops are on the way."}
            </p>
          </div>
        )}
      </div>
      <Notification/>
    </section>
  );
}
