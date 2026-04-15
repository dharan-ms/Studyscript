"use client";

import { useMemo } from "react";

/** Light cleanup for PDF glue: camelCase boundaries, punctuation, digit boundaries. */
function softenGlue(text) {
  if (!text || typeof text !== "string") return "";
  let t = text
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/([.,;:!?])([A-Za-z0-9])/g, "$1 $2")
    .replace(/(\d)([A-Za-z])/g, "$1 $2")
    .replace(/([A-Za-z])(\d)/g, "$1 $2");
  return t;
}

const INLINE_PATTERN =
  /\*\*([^*]+)\*\*|\b(moral|morals|lesson|lessons|conclusion|summary|important|remember|takeaway|key\s*idea|note\s+that|therefore|however|chapter|preface)\b/gi;

function highlightInline(text) {
  const segments = [];
  let last = 0;
  let m;
  INLINE_PATTERN.lastIndex = 0;
  while ((m = INLINE_PATTERN.exec(text)) !== null) {
    if (m.index > last) {
      segments.push({ type: "text", value: text.slice(last, m.index) });
    }
    if (m[1] !== undefined) {
      segments.push({ type: "bold", value: m[1] });
    } else if (m[2]) {
      segments.push({ type: "kw", value: m[0] });
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) {
    segments.push({ type: "text", value: text.slice(last) });
  }
  return segments.length ? segments : [{ type: "text", value: text }];
}

function classifyLine(raw) {
  const line = raw.trimEnd();
  const trimmed = line.trim();
  if (!trimmed) return { type: "spacer" };

  const bulletMatch = trimmed.match(/^[-*•]\s*(.+)$/);
  if (bulletMatch) {
    return { type: "bullet", text: bulletMatch[1] };
  }
  if (/^[-–—]\s*\S/.test(trimmed) && trimmed.length > 2) {
    return { type: "bullet", text: trimmed.replace(/^[-–—]\s*/, "") };
  }

  if (/^(chapter|section|part)\s+/i.test(trimmed)) {
    return { type: "heading", text: trimmed, level: 2 };
  }

  if (/^\d+[\.)]\s+\S/.test(trimmed)) {
    return { type: "numbered", text: trimmed };
  }

  if (
    trimmed.length >= 12 &&
    trimmed === trimmed.toUpperCase() &&
    /^[A-Z0-9\s,.'’\-–—:]+$/.test(trimmed) &&
    /\s/.test(trimmed)
  ) {
    return { type: "shout", text: trimmed };
  }

  return { type: "body", text: trimmed };
}

function LineSegments({ text }) {
  const parts = useMemo(() => highlightInline(text), [text]);
  return (
    <>
      {parts.map((p, i) => {
        if (p.type === "kw") {
          return (
            <mark
              key={i}
              className="rounded px-1 py-0.5 font-medium text-amber-100 bg-amber-500/25 ring-1 ring-amber-400/30"
            >
              {p.value}
            </mark>
          );
        }
        if (p.type === "bold") {
          return (
            <strong key={i} className="font-semibold text-cyan-200">
              {p.value}
            </strong>
          );
        }
        return <span key={i}>{p.value}</span>;
      })}
    </>
  );
}

export default function FormattedStudyText({ text, emptyMessage = "No content yet." }) {
  const lines = useMemo(() => {
    const raw = softenGlue(text || "").split("\n");
    return raw.map((line) => classifyLine(line));
  }, [text]);

  if (!text || !String(text).trim()) {
    return <p className="text-sm text-slate-500">{emptyMessage}</p>;
  }

  return (
    <div className="study-prose space-y-1 text-[15px] leading-relaxed [overflow-wrap:anywhere] [word-break:break-word]">
      {lines.map((row, idx) => {
        if (row.type === "spacer") {
          return <div key={idx} className="h-2" aria-hidden />;
        }
        if (row.type === "heading") {
          return (
            <h3
              key={idx}
              className="mb-1 mt-4 border-l-4 border-teal-400/80 pl-3 text-base font-bold uppercase tracking-wide text-teal-200 first:mt-0"
            >
              <LineSegments text={row.text} />
            </h3>
          );
        }
        if (row.type === "shout") {
          return (
            <p
              key={idx}
              className="rounded-lg border border-violet-500/25 bg-violet-500/10 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-violet-200"
            >
              <LineSegments text={row.text} />
            </p>
          );
        }
        if (row.type === "numbered") {
          return (
            <div
              key={idx}
              className="flex gap-3 rounded-lg border border-white/5 bg-gradient-to-r from-cyan-950/40 to-transparent py-2 pl-2 pr-3"
            >
              <span
                className="flex h-7 min-w-[1.75rem] shrink-0 items-center justify-center rounded-md bg-cyan-500/20 text-xs font-bold text-cyan-300"
                aria-hidden
              >
                {row.text.match(/^\d+/)?.[0] || ""}
              </span>
              <p className="min-w-0 flex-1 text-slate-200">
                <LineSegments text={row.text.replace(/^\d+[\.)]\s+/, "")} />
              </p>
            </div>
          );
        }
        if (row.type === "bullet") {
          return (
            <div key={idx} className="flex gap-3 py-1 pl-1">
              <span
                className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 shadow-[0_0_8px_rgba(52,211,153,0.5)]"
                aria-hidden
              />
              <p className="min-w-0 flex-1 text-slate-200">
                <LineSegments text={row.text} />
              </p>
            </div>
          );
        }
        return (
          <p key={idx} className="border-l-2 border-transparent py-0.5 pl-1 text-slate-300">
            <LineSegments text={row.text} />
          </p>
        );
      })}
    </div>
  );
}
