"use client";

import { useMemo, useState } from "react";
import FlashcardDeck from "./FlashcardDeck";
import FormattedStudyText from "./FormattedStudyText";
import QuizCards from "./QuizCards";

const TAB_CONFIG = [
  { id: "summary", label: "Summary" },
  { id: "keyPoints", label: "Key points" },
  { id: "quiz", label: "Quiz" },
  { id: "flashcards", label: "Flashcards" }
];

export default function ResultTabs({ document }) {
  const [active, setActive] = useState("summary");
  const tabs = useMemo(() => TAB_CONFIG, []);

  if (!document) return null;

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950/45 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.45)] backdrop-blur-xl">
      <div
        className="h-1 bg-gradient-to-r from-teal-400 via-cyan-400 to-emerald-400"
        aria-hidden
      />
      <div className="p-4 sm:p-5">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-teal-300/80">Results</p>
        <div className="mb-4 flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActive(tab.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                active === tab.id
                  ? "bg-gradient-to-r from-teal-500 to-cyan-600 text-slate-950 shadow-md shadow-teal-900/20"
                  : "bg-white/[0.06] text-slate-400 hover:bg-white/[0.1] hover:text-slate-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="max-h-[min(55vh,28rem)] overflow-y-auto rounded-xl border border-white/5 bg-gradient-to-b from-slate-950/80 via-slate-900/50 to-slate-950/80 p-4 sm:p-5">
          {active === "flashcards" ? (
            <FlashcardDeck flashcards={document.flashcards} />
          ) : active === "quiz" ? (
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
