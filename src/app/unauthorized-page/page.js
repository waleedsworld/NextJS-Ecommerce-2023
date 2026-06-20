"use client";

import { useRouter } from "next/navigation";

export default function Unauthorized() {
  const router = useRouter();

  return (
    <section className="min-h-screen bg-gray-100">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mt-8 max-w-screen-md px-4 sm:px-6 lg:px-8">
          <div className="bg-white shadow">
            <div className="flex flex-col items-center gap-4 px-4 py-12 text-center sm:px-8 sm:py-16">
              <p className="text-5xl font-extrabold tracking-tight text-gray-900">
                403
              </p>
              <h1 className="text-xl font-bold text-gray-900">
                You don&apos;t have access to this page
              </h1>
              <p className="max-w-sm text-sm text-gray-500">
                You may need to sign in with an account that has the right
                permissions, or head back to the storefront.
              </p>
              <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={() => router.push("/")}
                  className="inline-block bg-black px-6 py-3 text-xs font-medium uppercase tracking-wide text-white"
                >
                  Back to Home
                </button>
                <button
                  onClick={() => router.push("/login")}
                  className="inline-block border border-black px-6 py-3 text-xs font-medium uppercase tracking-wide text-black transition-colors hover:bg-black hover:text-white"
                >
                  Login
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
