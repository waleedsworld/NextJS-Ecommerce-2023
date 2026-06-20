"use client";

import { useRouter } from "next/navigation";
import ProductButton from "./ProductButtons";
import ProductTile from "./ProductTile";
import { useEffect } from "react";
import Notification from "../Notification";

export default function CommonListing({ data }) {
  const router = useRouter();

  useEffect(() => {
    router.refresh();
  }, []);

  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
        {data && data.length ? (
          <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-4 lg:mt-16">
            {data.map((item) => (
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
          <div className="mt-10 flex flex-col items-center justify-center gap-3 py-20 text-center">
            <h2 className="text-xl font-semibold text-gray-900">
              No products found
            </h2>
            <p className="max-w-md text-sm text-gray-500">
              There is nothing to show here just yet. Please check back soon —
              fresh drops are on the way.
            </p>
          </div>
        )}
      </div>
      <Notification/>
    </section>
  );
}
