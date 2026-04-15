import Link from "next/link";
import { Oswald } from "next/font/google";
import { SITE_NAME } from "../lib/site";

const wordmark = Oswald({ subsets: ["latin"], weight: "700", display: "swap" });

/** Brand wordmark — bold condensed sans (Oswald), all caps. */
export default function SiteName({ href = "/", className = "" }) {
  return (
    <Link
      href={href}
      className={`${wordmark.className} inline-block text-xl font-bold uppercase tracking-tight text-slate-100 antialiased drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)] transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/50 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 sm:text-2xl md:text-3xl ${className}`}
      aria-label={`${SITE_NAME} home`}
    >
      {SITE_NAME}
    </Link>
  );
}
