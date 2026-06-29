"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

// Key under which the recently-viewed history is persisted in localStorage.
const STORAGE_KEY = "recentlyViewedProducts";
// Upper bound on how many products we remember, newest first.
const MAX_ITEMS = 8;

// Keep only the fields we actually render so the localStorage payload stays
// small and never carries anything sensitive.
function toStoredShape(item) {
  return {
    _id: item._id,
    name: item.name,
    price: item.price,
    imageUrl: item.imageUrl,
    onSale: item.onSale,
    priceDrop: item.priceDrop,
  };
}

/**
 * RecentlyViewed records the product the customer is currently looking at into
 * localStorage and renders a strip of the products they viewed before it.
 *
 * It is fully client-side and self-contained: nothing is sent to the server,
 * the current product is excluded from the strip, and duplicates are collapsed
 * so revisiting a product simply moves it back to the front of the history.
 */
export default function RecentlyViewed({ currentItem }) {
  const router = useRouter();
  const [previouslyViewed, setPreviouslyViewed] = useState([]);

  useEffect(() => {
    if (!currentItem || !currentItem._id) return;

    let history = [];
    try {
      history = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (e) {
      history = [];
    }

    // Everything the user saw before this visit (excluding the current item)
    // is what we surface as "recently viewed".
    const withoutCurrent = history.filter(
      (product) => product && product._id !== currentItem._id
    );
    setPreviouslyViewed(withoutCurrent.slice(0, MAX_ITEMS));

    // Move the current product to the front of the persisted history.
    const updatedHistory = [
      toStoredShape(currentItem),
      ...withoutCurrent,
    ].slice(0, MAX_ITEMS);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHistory));
    } catch (e) {
      // Ignore storage write failures (e.g. private mode / quota) — the strip
      // still works for the current session from in-memory state.
    }
  }, [currentItem]);

  if (!previouslyViewed.length) return null;

  return (
    <div className="mt-16 border-t border-gray-200 pt-10">
      <h2 className="text-lg font-bold text-gray-900">Recently Viewed</h2>
      <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-4">
        {previouslyViewed.map((product) => {
          const salePrice =
            product.onSale === "yes"
              ? (
                  product.price -
                  product.price * (product.priceDrop / 100)
                ).toFixed(2)
              : null;

          return (
            <article
              key={product._id}
              onClick={() => router.push(`/product/${product._id}`)}
              className="relative flex flex-col overflow-hidden border cursor-pointer"
            >
              <div className="h-52 overflow-hidden">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="my-4 mx-auto flex w-10/12 flex-col items-start">
                <div className="mb-2 flex">
                  <p
                    className={`mr-3 text-sm font-semibold ${
                      salePrice ? "line-through" : ""
                    }`}
                  >{`$ ${product.price}`}</p>
                  {salePrice ? (
                    <p className="mr-3 text-sm font-semibold text-red-700">{`$ ${salePrice}`}</p>
                  ) : null}
                </div>
                <h3 className="text-gray-400 text-sm">{product.name}</h3>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
