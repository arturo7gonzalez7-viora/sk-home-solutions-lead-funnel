import Landing from "./components/Landing";
import { DEFAULT_HEADLINE } from "@/lib/lead-meta";

// Default headline. Links with ?angle=repairs|cleanout|timeline|inherited are
// rewritten (next.config.ts) to the matching static page in app/a/[angle].
export default function Home() {
  return <Landing copy={DEFAULT_HEADLINE} />;
}
