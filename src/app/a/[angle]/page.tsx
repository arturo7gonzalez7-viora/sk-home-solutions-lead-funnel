import { notFound } from "next/navigation";
import Landing from "../../components/Landing";
import { ANGLES, toAngle, type AngleKey } from "@/lib/lead-meta";

// One prebuilt page per ad angle. Visitors land on /?angle=repairs etc. and
// next.config.ts serves this page without changing the address bar.
export function generateStaticParams() {
  return (Object.keys(ANGLES) as AngleKey[]).map((angle) => ({ angle }));
}

export default async function AnglePage({ params }: { params: Promise<{ angle: string }> }) {
  const key = toAngle((await params).angle);
  if (!key) notFound();
  return <Landing copy={ANGLES[key]} />;
}
