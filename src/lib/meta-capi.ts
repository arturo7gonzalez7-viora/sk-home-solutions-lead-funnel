// Meta Conversions API: sends the same event the browser pixel sends, from
// the server, with the same event_id so Meta counts it once.
//
// Env vars (Vercel project settings):
//   META_CAPI_ACCESS_TOKEN  – token from Events Manager > dataset > Settings >
//                             Conversions API > Generate access token. Without it
//                             nothing is sent (the browser pixel still works).
//   META_TEST_EVENT_CODE    – optional, e.g. TEST12345, to see events under
//                             "Test events" in Events Manager while testing.
//   META_GRAPH_VERSION      – optional, defaults to v24.0
import { createHash } from "node:crypto";
import { metaEventName } from "./lead-meta";

export const PIXEL_ID = "1777575882840190";

const sha = (v: string) => createHash("sha256").update(v).digest("hex");
const hashed = (v: string | null | undefined) => {
  const t = (v ?? "").trim().toLowerCase();
  return t ? [sha(t)] : undefined;
};

export type CapiLead = {
  id: string;
  full_name: string | null;
  phone: string | null;
  city: string | null;
  state: string | null;
  zip: string | null;
  landing_url: string | null;
  lead_bucket: string | null;
};

export type CapiContext = {
  eventId: string;
  ip: string | null;
  userAgent: string | null;
  fbp: string | null;
  fbc: string | null;
};

// Builds the event exactly as Meta wants it: personal data normalized and
// SHA-256 hashed, browser identifiers (ip, user agent, fbp, fbc) left as is.
export function buildCapiEvent(l: CapiLead, ctx: CapiContext, now = Date.now()) {
  const [first, ...rest] = (l.full_name ?? "").trim().split(/\s+/);
  let phone = (l.phone ?? "").replace(/\D/g, "");
  if (phone.length === 10) phone = `1${phone}`;
  return {
    event_name: metaEventName(l.lead_bucket),
    event_time: Math.floor(now / 1000),
    event_id: ctx.eventId,
    action_source: "website",
    event_source_url: l.landing_url ?? undefined,
    user_data: {
      ph: hashed(phone),
      fn: hashed(first),
      ln: hashed(rest.join("")),
      ct: hashed((l.city ?? "").replace(/[^a-z]/gi, "")),
      st: hashed(l.state),
      zp: hashed((l.zip ?? "").slice(0, 5)),
      country: hashed("us"),
      external_id: hashed(l.id),
      client_ip_address: ctx.ip ?? undefined,
      client_user_agent: ctx.userAgent ?? undefined,
      fbp: ctx.fbp ?? undefined,
      fbc: ctx.fbc ?? undefined,
    },
  };
}

// Returns a short status string to store on the lead. Never throws.
export async function sendCapiEvent(l: CapiLead, ctx: CapiContext): Promise<string> {
  const token = process.env.META_CAPI_ACCESS_TOKEN;
  if (!token) return "skipped: META_CAPI_ACCESS_TOKEN not set";
  const version = process.env.META_GRAPH_VERSION ?? "v24.0";
  const event = buildCapiEvent(l, ctx);
  const body: Record<string, unknown> = { data: [event] };
  if (process.env.META_TEST_EVENT_CODE) body.test_event_code = process.env.META_TEST_EVENT_CODE;
  try {
    const res = await fetch(
      `https://graph.facebook.com/${version}/${PIXEL_ID}/events?access_token=${encodeURIComponent(token)}`,
      { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) },
    );
    const json = (await res.json().catch(() => ({}))) as { events_received?: number; error?: { message?: string } };
    if (!res.ok) return `error ${res.status}: ${json.error?.message ?? "unknown"}`.slice(0, 500);
    return `sent ${event.event_name} (${json.events_received ?? 0} received)`;
  } catch (err) {
    return `error: ${String(err)}`.slice(0, 500);
  }
}
