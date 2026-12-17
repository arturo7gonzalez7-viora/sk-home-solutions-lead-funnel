type PixelWindow = Window & { fbq?: (...args: unknown[]) => void };

let sent = false;

// Called only after a form is saved, never on page load or button click.
// Owners and heirs ("seller") count as a Meta "Lead", so the ads optimize for
// them; anyone else is recorded as a custom "OtherSubmission" event instead.
// Fires at most once per page. The pixel loads after the page does, so if it
// isn't ready yet this waits for it (up to 15 seconds).
export function trackSubmission(bucket: string) {
  if (typeof window === "undefined" || sent) return;
  sent = true;
  const fire = () => {
    const fbq = (window as PixelWindow).fbq;
    if (!fbq) return false;
    if (bucket === "seller") fbq("track", "Lead");
    else fbq("trackCustom", "OtherSubmission");
    return true;
  };
  if (fire()) return;
  let tries = 0;
  const timer = window.setInterval(() => {
    if (fire() || ++tries >= 60) window.clearInterval(timer);
  }, 250);
}
