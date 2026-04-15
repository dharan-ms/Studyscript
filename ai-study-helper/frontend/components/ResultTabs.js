"use client";

import { useMemo, useState } from "react";
import FormattedStudyText from "./FormattedStudyText";
import QuizCards from "./QuizCards";

const TAB_CONFIG = [
  { id: "summary", label: "Summary" },
  { id: "keyPoints", label: "Key points" },
  { id: "quiz", label: "Quiz" }
];

export default function ResultTabs({ document }) {
  const [active, setActive] = useState("summary");
  const tabs = useMemo(() => TAB_CONFIG, []);

  if (!document) return null;

  return (
    <div className="lux-panel lux-shimmer overflow-hidden rounded-2xl">
      <div
        className="h-1 bg-gradient-to-r from-amber-300/70 via-yellow-200/55 to-amber-500/70"
        aria-hidden
      />
      <div className="p-4 sm:p-5">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-amber-100/80">Results</p>
        <div className="mb-4 flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActive(tab.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                active === tab.id
                  ? "border border-amber-200/45 bg-gradient-to-r from-[#4a3616]/95 via-[#6a4a1a]/92 to-[#8b6122]/88 text-amber-50 shadow-md shadow-amber-900/25"
                  : "border border-white/10 bg-white/[0.03] text-slate-400 hover:border-amber-200/20 hover:bg-white/[0.06] hover:text-slate-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="max-h-[min(55vh,28rem)] overflow-y-auto rounded-xl border border-amber-200/10 bg-gradient-to-b from-black/60 via-black/35 to-black/60 p-4 sm:p-5">
          {active === "quiz" ? (
            <QuizCards quizText={document.quiz} />
          ) : (
            <FormattedStudyText
              text={document[active]}
              emptyMessage="No content yet — generate to fill this tab."
            />
          )}
        </div>
      </div>
    </div>
  );
}
