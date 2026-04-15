import Link from "next/link";
import { SITE_NAME } from "../lib/site";

/** Brand wordmark image supplied by user. */
export default function SiteName({ href = "/", className = "" }) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center rounded-md transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/50 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 ${className}`}
      aria-label={`${SITE_NAME} home`}
    >
      <img
        src="/branding/thesai-wordmark.png"
        alt={SITE_NAME}
        className="h-8 w-auto object-contain sm:h-9 md:h-10"
      />
    </Link>
  );
}
