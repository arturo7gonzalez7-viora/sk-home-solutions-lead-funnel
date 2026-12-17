// Shared lead constants and types (safe to import from client components).

export const STATUSES = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "offer_sent", label: "Offer sent" },
  { value: "under_contract", label: "Under contract" },
  { value: "closed", label: "Closed" },
  { value: "dead", label: "Dead" },
] as const;

// Shown next to the call-permission checkbox and stored word-for-word with
// each lead that checks it. If you change the wording, old leads keep the
// version they actually agreed to.
export const CONSENT_TEXT =
  "I agree that SK Home Solutions may call and text me at the number above about my property and a cash offer, including automated calls and calls from an automated assistant using an artificial or prerecorded voice. Consent is not required to sell your home. Msg & data rates may apply. Reply STOP to opt out.";

export type LeadStatus = (typeof STATUSES)[number]["value"];

export const CONDITION_LABELS: Record<string, string> = {
  move_in_ready: "Move-in ready",
  clean_working: "Clean, dated",
  needs_some_work: "Needs some work",
  needs_major_work: "Needs major work",
};

export const TIMELINE_LABELS: Record<string, string> = {
  asap: "ASAP",
  "30_days": "Within 30 days",
  "90_days": "Within 90 days",
  just_looking: "Just exploring",
};

export type Lead = {
  id: string;
  created_at: string;
  updated_at: string;
  address: string | null;
  city: string | null;
  state: string | null;
  zip: string | null;
  estimated_value: string | null;
  condition: string | null;
  reason_for_selling: string | null;
  timeline: string | null;
  full_name: string | null;
  phone: string | null;
  email: string | null;
  step_completed: number;
  source: string | null;
  status: string;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_content: string | null;
  utm_term: string | null;
  fbclid: string | null;
  referrer: string | null;
  landing_url: string | null;
  notes: string | null;
  call_consent?: boolean;
  retell_call_id?: string | null;
  call_status?: string | null;
  call_error?: string | null;
  call_summary?: string | null;
  call_successful?: boolean | null;
  call_recording_url?: string | null;
  crm_lead_id?: string | null;
  crm_error?: string | null;
  owner_status?: string | null;
  angle?: string | null;
  lead_bucket?: string | null;
};

// "Complete" = they reached the contact step and gave a phone number.
export function isComplete(lead: Pick<Lead, "step_completed" | "phone">) {
  return lead.step_completed >= 3 && !!lead.phone;
}

// SK Home Solutions only buys in Colorado. Colorado ZIP codes run 80001-81699.
export function isColoradoZip(zip: string | null | undefined) {
  const m = /^\s*(\d{5})(?:-\d{4})?\s*$/.exec(zip ?? "");
  if (!m) return false;
  const n = Number(m[1]);
  return n >= 80001 && n <= 81699;
}

export function isColoradoState(state: string | null | undefined) {
  return /^\s*(co|colo\.?|colorado)\s*$/i.test(state ?? "");
}

// Ad angles: ?angle=<key> in the ad link swaps the landing page headline.
export const ANGLES = {
  repairs: {
    headline: "Don't fix a thing. We buy your house as-is.",
    subline: "No repairs, no cleaning, no fees. Answer a few quick questions and we'll call you.",
  },
  cleanout: {
    headline: "Leave everything behind. We handle the cleanout.",
    subline: "Take what you want and leave the rest. Answer a few quick questions and we'll call you.",
  },
  timeline: {
    headline: "Sell on your timeline. You pick the closing date.",
    subline: "Close fast or take your time. Answer a few quick questions and we'll call you.",
  },
  inherited: {
    headline: "Inherited a house you don't want?",
    subline: "We buy inherited and probate homes as-is, in any condition. Answer a few quick questions and we'll call you.",
  },
} as const;

export type AngleKey = keyof typeof ANGLES;

export const DEFAULT_HEADLINE = {
  headline: "Get a cash offer on your house.",
  subline: "Answer a few quick questions and we'll call you.",
};

export function toAngle(v: unknown): AngleKey | null {
  const k = typeof v === "string" ? v.trim().toLowerCase() : "";
  return Object.hasOwn(ANGLES, k) ? (k as AngleKey) : null;
}

// "What's your connection to the property?"
export const OWNER_STATUSES = [
  { value: "owner", label: "I own it" },
  { value: "inherited", label: "I inherited it" },
  { value: "other", label: "Other" },
] as const;

export const OWNER_STATUS_LABELS: Record<string, string> = Object.fromEntries(
  OWNER_STATUSES.map((o) => [o.value, o.label]),
);

// "What's going on with the house?" Saved word-for-word as reason_for_selling.
export const SELLING_REASONS = [
  "Inherited or probate",
  "Behind on payments",
  "Tired landlord",
  "Needs repairs",
  "Moving or divorce",
  "Other",
] as const;

// Owners and heirs are sellers; everyone else (agents, investors, etc.) is "other".
export function leadBucket(ownerStatus: string | null | undefined): "seller" | "other" {
  return ownerStatus === "owner" || ownerStatus === "inherited" ? "seller" : "other";
}

// The Meta event for a submission. Only owners and heirs are a "Lead" (what
// the ads optimize for); everyone else is the custom "NonOwnerSubmit".
export function metaEventName(bucket: string | null | undefined): "Lead" | "NonOwnerSubmit" {
  return bucket === "seller" ? "Lead" : "NonOwnerSubmit";
}
