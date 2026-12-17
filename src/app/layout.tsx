import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "@fontsource/outfit/latin-300.css";
import "@fontsource/outfit/latin-400.css";
import "@fontsource/outfit/latin-500.css";
import "@fontsource/outfit/latin-600.css";
import "./globals.css";

// Self-hosted and preloaded by Next, with a size-matched fallback, so the
// headline paints right away on slow phones instead of waiting for the font.
const manrope = Manrope({ subsets: ["latin"], display: "swap", variable: "--font-manrope" });

export const metadata: Metadata = {
  title: "SK Home Solutions | Sell Your House for Cash",
  description:
    "Get a quick, no obligation cash offer on your home. Any condition, any timeline, no fees, no hassle. Tell us about your property and SK Home Solutions handles the rest.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-ink">
        {children}
      </body>
    </html>
  );
}
