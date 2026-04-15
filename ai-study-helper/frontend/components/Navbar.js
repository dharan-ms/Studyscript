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
    <header className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-slate-950/55 px-4 py-3 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:px-5">
      <SiteName href="/dashboard" className="text-slate-50" />
      <div className="flex items-center gap-3 sm:gap-4">
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-teal-400/35 bg-gradient-to-br from-teal-500/25 to-cyan-600/15 text-xs font-bold text-teal-100"
            aria-hidden
          >
            {initials(display)}
          </span>
          <span className="hidden truncate text-sm font-medium text-slate-200 sm:inline max-w-[10rem] md:max-w-xs">
            {display}
          </span>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="shrink-0 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-teal-400/40 hover:bg-teal-500/10 hover:text-teal-100"
        >
          Log out
        </button>
      </div>
    </header>
  );
}
