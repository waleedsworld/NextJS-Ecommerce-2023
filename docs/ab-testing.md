# A/B testing harness

A lightweight, dependency-free way to run experiments in the storefront. It
gives you **deterministic variant assignment** (a visitor always sees the same
variant), a **React hook** for the UI, and a small **event endpoint** for
exposures and conversions. No third-party service or SDK is required.

## Pieces

| File | Role |
| ---- | ---- |
| `src/utils/abTesting.js` | Pure core — experiment registry, hashing, weighted assignment. No React, no browser APIs. |
| `src/hooks/useExperiment.js` | Client hook — persists the visitor id + variant in cookies and beacons events. |
| `src/app/api/ab-events/route.js` | Collection endpoint — validates and records exposure/conversion events. |

## Declaring an experiment

Add an entry to `EXPERIMENTS` in `src/utils/abTesting.js`:

```js
export const EXPERIMENTS = {
  home_hero_cta: {
    key: "home_hero_cta",
    variants: ["control", "urgency"], // first entry is the control
    weights: [50, 50],                 // optional; even split if omitted
  },
};
```

Assignment is `FNV-1a(visitorId + ":" + key) % totalWeight`, so a visitor is
bucketed independently per experiment and the split honours `weights`.

## Using it in a component

```jsx
"use client";
import useExperiment from "@/hooks/useExperiment";

export default function HeroCta() {
  const { variant, track } = useExperiment("home_hero_cta");
  const label = variant === "urgency" ? "Shop Now" : "Explore Collection";

  return (
    <button onClick={() => track("hero_cta_click")}>
      {label}
    </button>
  );
}
```

- `variant` is `null` until assignment runs on the client, then one of the
  configured variant ids. An `exposure` event fires automatically on assignment.
- `track(event, meta?)` records a `conversion` event tied to the assigned
  variant.

The live example is the home page hero CTA (`src/app/page.js`).

## Where the events go

`POST /api/ab-events` validates the payload and, by default, logs a single
structured line per event:

```
[ab-event] {"type":"conversion","experiment":"home_hero_cta","variant":"urgency","event":"hero_cta_click","ts":1718900000000}
```

That is enough for log-based analytics or a quick sanity check in development.
To persist events durably, replace the body of `recordEvent` in the route with a
Mongo insert, a queue push, or a forward to your analytics provider.

## Notes

- Cookies used: `ab_uid` (stable visitor id) and `ab_<experiment key>` (assigned
  variant), both `SameSite=Lax` with a 180-day lifetime.
- Events are sent with `navigator.sendBeacon` when available (falling back to a
  `keepalive` fetch) and never throw, so analytics can't break the UX.
- If you change an experiment's `variants`, visitors holding a now-invalid
  variant are transparently re-assigned on their next visit.
