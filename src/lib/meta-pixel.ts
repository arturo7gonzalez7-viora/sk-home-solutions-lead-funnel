type PixelWindow = Window & { fbq?: (...args: unknown[]) => void };

// Called only after a form is saved. Owners and heirs ("seller") count as a
// Meta "Lead", so the ads optimize for them; anyone else is recorded as a
// custom "OtherSubmission" event instead.
export function trackSubmission(bucket: string) {
  if (typeof window === "undefined") return;
  const fbq = (window as PixelWindow).fbq;
  if (!fbq) return;
  if (bucket === "seller") fbq("track", "Lead");
  else fbq("trackCustom", "OtherSubmission");
}
