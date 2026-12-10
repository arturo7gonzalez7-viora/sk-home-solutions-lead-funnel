import Image from "next/image";
import Link from "next/link";

// Shared plain white layout for /privacy and /terms.
export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-dvh flex-col bg-white font-sans text-ink">
      <header className="border-b border-ink/8">
        <div className="mx-auto flex max-w-2xl items-center gap-2.5 px-4 py-2.5 sm:px-5">
          <Link href="/" className="flex items-center gap-2.5">
            <Image src="/sk-logo.png" alt="" width={44} height={42} className="h-7 w-auto" />
            <span className="text-[15px] font-bold tracking-tight">SK Home Solutions</span>
          </Link>
        </div>
      </header>
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 pt-8 pb-14 sm:px-5">
        <h1 className="text-3xl font-extrabold tracking-tight">{title}</h1>
        <p className="mt-1 text-[14px] text-ink/50">Last updated {updated}</p>
        <div className="mt-6 space-y-6 text-[16px] leading-relaxed text-ink/80 [&_h2]:mb-1.5 [&_h2]:text-[18px] [&_h2]:font-bold [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-1">
          {children}
        </div>
      </main>
      <footer className="border-t border-ink/8 py-5 text-center text-[13px] text-ink/45">
        &copy; 2026 SK Home Solutions &middot; Denver, Colorado
        <span className="mx-2">&middot;</span>
        <Link href="/privacy" className="underline underline-offset-2 hover:text-ink/70">Privacy</Link>
        <span className="mx-2">&middot;</span>
        <Link href="/terms" className="underline underline-offset-2 hover:text-ink/70">Terms</Link>
      </footer>
    </div>
  );
}
