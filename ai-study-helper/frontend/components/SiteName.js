import Link from "next/link";
import Image from "next/image";
import { SITE_NAME } from "../lib/site";

/** Brand wordmark text with logo and existing app typography. */
export default function SiteName({ href = "/", className = "" }) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 rounded-md transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/50 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 ${className}`}
      aria-label={`${SITE_NAME} home`}
    >
      <Image
        src="/logo.png"
        alt=""
        width={44}
        height={44}
        className="h-12 w-12 object-contain sm:h-14 sm:w-14"
        priority
      />
      <span
        className="text-[2.3rem] font-black leading-none tracking-[-0.03em] sm:text-[2.6rem]"
        style={{ fontFamily: "Georgia, 'Times New Roman', Times, serif" }}
      >
        {SITE_NAME}
      </span>
    </Link>
  );
}
