"use client";

import Cookies from "js-cookie";
import { useCallback, useEffect, useState } from "react";
import {
  VISITOR_COOKIE,
  assignVariant,
  experimentCookieName,
  generateVisitorId,
  resolveExperiment,
} from "@/utils/abTesting";

const COOKIE_MAX_AGE_DAYS = 180;

// Return the stable per-visitor id, creating and persisting one on first visit.
function getOrCreateVisitorId() {
  let id = Cookies.get(VISITOR_COOKIE);
  if (!id) {
    id = generateVisitorId();
    Cookies.set(VISITOR_COOKIE, id, { expires: COOKIE_MAX_AGE_DAYS, sameSite: "lax" });
  }
  return id;
}

// Fire-and-forget event beacon. Uses navigator.sendBeacon when available so the
// request survives page navigations, and falls back to a keepalive fetch.
export function trackExperimentEvent(payload) {
  if (typeof window === "undefined") return;

  const body = JSON.stringify({ ...payload, ts: Date.now() });
  try {
    if (navigator.sendBeacon) {
      const blob = new Blob([body], { type: "application/json" });
      navigator.sendBeacon("/api/ab-events", blob);
      return;
    }
  } catch {
    // Fall through to fetch below.
  }

  fetch("/api/ab-events", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => {
    // Analytics must never break the UX; swallow transport errors.
  });
}

/**
 * useExperiment — assign the current visitor to a variant and expose helpers to
 * record exposure and conversion events.
 *
 * @param {string|object} experimentOrKey  A key from EXPERIMENTS or its config.
 * @returns {{ variant: string|null, isReady: boolean, track: (event: string, meta?: object) => void }}
 */
export default function useExperiment(experimentOrKey) {
  const experiment = resolveExperiment(experimentOrKey);
  const [variant, setVariant] = useState(null);

  useEffect(() => {
    if (!experiment) return;

    const cookieName = experimentCookieName(experiment.key);
    let assigned = Cookies.get(cookieName);

    // Re-assign when the cookie is missing or holds a variant that is no longer
    // part of the experiment (e.g. variants were changed since last visit).
    if (!assigned || !experiment.variants.includes(assigned)) {
      const visitorId = getOrCreateVisitorId();
      assigned = assignVariant(experiment, visitorId);
      if (assigned) {
        Cookies.set(cookieName, assigned, { expires: COOKIE_MAX_AGE_DAYS, sameSite: "lax" });
      }
    }

    setVariant(assigned || null);

    if (assigned) {
      trackExperimentEvent({ type: "exposure", experiment: experiment.key, variant: assigned });
    }
    // Assignment should run once per experiment mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [experiment && experiment.key]);

  const track = useCallback(
    (event, meta = {}) => {
      if (!experiment || !variant) return;
      trackExperimentEvent({
        type: "conversion",
        experiment: experiment.key,
        variant,
        event,
        meta,
      });
    },
    [experiment, variant]
  );

  return { variant, isReady: variant !== null, track };
}
