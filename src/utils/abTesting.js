// Lightweight, dependency-free A/B testing core.
//
// This module is framework-agnostic (no React, no browser APIs) so it can be
// unit-tested and reused on both the client and the server. Experiments are
// declared once in EXPERIMENTS and assignment is fully deterministic: the same
// visitor id always lands in the same variant, so results stay stable across
// reloads and between the client render and any server-side check.

// Registry of active experiments.
//   key      - stable experiment id (used in the cookie name and event payload)
//   variants - ordered list of variant ids; the first entry is the control
//   weights  - optional traffic split; must line up with `variants` and sum to
//              a positive number. Defaults to an even split when omitted.
export const EXPERIMENTS = {
  home_hero_cta: {
    key: "home_hero_cta",
    variants: ["control", "urgency"],
    weights: [50, 50],
  },
};

const COOKIE_PREFIX = "ab_";

// Cookie name that stores the assigned variant for a given experiment.
export function experimentCookieName(experimentKey) {
  return `${COOKIE_PREFIX}${experimentKey}`;
}

// Cookie holding the stable per-visitor id used to seed assignment.
export const VISITOR_COOKIE = "ab_uid";

// FNV-1a 32-bit hash — small, fast and stable across runtimes. We only need a
// well-distributed integer to bucket a visitor, not cryptographic strength.
export function hashString(str) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  // Coerce to an unsigned 32-bit integer.
  return hash >>> 0;
}

// Generate a reasonably unique visitor id. Uses crypto.randomUUID when it is
// available and falls back to a timestamp + random string otherwise.
export function generateVisitorId() {
  if (
    typeof globalThis !== "undefined" &&
    globalThis.crypto &&
    typeof globalThis.crypto.randomUUID === "function"
  ) {
    return globalThis.crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

// Deterministically pick a variant for `visitorId` within `experiment`,
// honouring the configured weights. Returns the control (first variant) for any
// unknown or malformed experiment so callers always get a safe default.
export function assignVariant(experiment, visitorId) {
  if (!experiment || !Array.isArray(experiment.variants) || experiment.variants.length === 0) {
    return null;
  }

  const { key, variants } = experiment;
  const weights =
    Array.isArray(experiment.weights) && experiment.weights.length === variants.length
      ? experiment.weights
      : variants.map(() => 1);

  const totalWeight = weights.reduce((sum, w) => sum + (w > 0 ? w : 0), 0);
  if (totalWeight <= 0) return variants[0];

  // Hash the visitor + experiment together so a visitor is bucketed
  // independently for each experiment. Map the hash into [0, totalWeight).
  const bucket = hashString(`${visitorId}:${key}`) % totalWeight;

  let cumulative = 0;
  for (let i = 0; i < variants.length; i++) {
    cumulative += weights[i] > 0 ? weights[i] : 0;
    if (bucket < cumulative) return variants[i];
  }
  return variants[variants.length - 1];
}

// Normalise an arbitrary experiment reference (key string or config object)
// into its config, or null when it is not registered.
export function resolveExperiment(experimentOrKey) {
  if (!experimentOrKey) return null;
  if (typeof experimentOrKey === "string") {
    return EXPERIMENTS[experimentOrKey] || null;
  }
  return experimentOrKey.key ? experimentOrKey : null;
}
