import { NextResponse } from "next/server";

// Collection endpoint for A/B testing events (exposures and conversions).
//
// It is intentionally storage-agnostic: by default it just logs a normalised
// event line, which is enough to feed log-based analytics or to eyeball the
// split in development. Swap the `recordEvent` body for a DB insert, a queue
// push, or a forward to your analytics provider when you need durable storage.

export const dynamic = "force-dynamic";

const VALID_TYPES = new Set(["exposure", "conversion"]);

function recordEvent(event) {
  // Structured, single-line log so it is easy to grep or ship to a log drain.
  console.log(`[ab-event] ${JSON.stringify(event)}`);
}

export async function POST(req) {
  let payload;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const { type, experiment, variant } = payload || {};

  if (!type || !VALID_TYPES.has(type) || !experiment || !variant) {
    return NextResponse.json(
      { success: false, message: "Missing or invalid event fields" },
      { status: 400 }
    );
  }

  recordEvent({
    type,
    experiment: String(experiment),
    variant: String(variant),
    event: payload.event ? String(payload.event) : undefined,
    meta: payload.meta && typeof payload.meta === "object" ? payload.meta : undefined,
    ts: typeof payload.ts === "number" ? payload.ts : Date.now(),
  });

  // 204-style ack kept as 200 JSON for beacon/fetch symmetry.
  return NextResponse.json({ success: true });
}
