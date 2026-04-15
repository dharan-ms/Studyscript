"use client";

import SiteName from "./SiteName";

function initials(name) {
  if (!name || typeof name !== "string") return "?";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export default function Navbar({ user, onLogout }) {
  const display = user?.name || "Student";

  return (
    <header className="flex items-center justify-between gap-4 rounded-2xl border border-amber-200/15 bg-gradient-to-br from-[#050506]/90 via-[#09090b]/85 to-[#111113]/80 px-4 py-3 shadow-[0_18px_45px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:px-5">
      <SiteName href="/dashboard" className="text-slate-50" />
      <div className="flex items-center gap-4 sm:gap-6">
        <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-amber-200/20 bg-black/35 px-2.5 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-300/35 bg-gradient-to-br from-[#3a2b12] via-[#2a1e0f] to-[#151311] text-sm font-bold tracking-wide text-amber-100 shadow-[inset_0_1px_0_rgba(251,191,36,0.35)]"
            aria-hidden
          >
            {initials(display)}
          </span>
          <span className="hidden max-w-[10rem] truncate rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-sm font-medium text-amber-50/95 sm:inline md:max-w-xs">
            {display}
          </span>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="shrink-0 rounded-xl border border-amber-200/35 bg-gradient-to-b from-amber-200/12 to-amber-100/5 px-5 py-2 text-sm font-semibold text-amber-100 transition hover:border-amber-100/55 hover:from-amber-200/20 hover:to-amber-100/12 hover:text-white"
        >
          Log out
        </button>
      </div>
    </header>
  );
}
