import { metaEventName } from "./lead-meta";

type PixelWindow = Window & { fbq?: (...args: unknown[]) => void };

let sent = false;

// A fresh id for one submission. The browser pixel and the server
// (Conversions API) both send it, so Meta counts the event once.
export function newEventId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

// Meta's browser ids, passed to the server so its copy of the event matches
// this visitor. _fbc is built from the ad click id if the cookie isn't set yet.
export function metaBrowserIds(fbclid: string | null | undefined) {
  if (typeof document === "undefined") return { fbp: null, fbc: null };
  const cookie = (name: string) =>
    document.cookie.split("; ").find((c) => c.startsWith(`${name}=`))?.split("=")[1] ?? null;
  const fbc = cookie("_fbc") ?? (fbclid ? `fb.1.${Date.now()}.${fbclid}` : null);
  return { fbp: cookie("_fbp"), fbc };
}

// Called only after a form is saved, never on page load or button click.
// Owners and heirs ("seller") send "Lead"; anyone else sends "NonOwnerSubmit".
// Fires at most once per page. The pixel loads after the page does, so if it
// isn't ready yet this waits for it (up to 15 seconds).
export function trackSubmission(bucket: string, eventId: string) {
  if (typeof window === "undefined" || sent) return;
  sent = true;
  const name = metaEventName(bucket);
  const fire = () => {
    const fbq = (window as PixelWindow).fbq;
    if (!fbq) return false;
    if (name === "Lead") fbq("track", "Lead", {}, { eventID: eventId });
    else fbq("trackCustom", name, {}, { eventID: eventId });
    return true;
  };
  if (fire()) return;
  let tries = 0;
  const timer = window.setInterval(() => {
    if (fire() || ++tries >= 60) window.clearInterval(timer);
  }, 250);
}
