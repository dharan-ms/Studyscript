"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";

const parseQuizBlocks = (quizText = "") => {
  const blocks = quizText
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);

  return blocks
    .map((block) => {
      const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
      if (!lines.length) return null;

      const question = lines[0].replace(/^\d+\.\s*/, "");
      const options = lines
        .filter((line) => /^[A-D]\)/.test(line))
        .map((line) => ({ label: line.slice(0, 1), text: line.slice(2).trim() }));
      const answerLine = lines.find((line) => /^Answer:\s*[A-D]/i.test(line));
      const answer = answerLine ? answerLine.replace(/^Answer:\s*/i, "").trim().slice(0, 1) : null;

      if (!question || !options.length) return null;
      return { question, options, answer };
    })
    .filter(Boolean);
};

export default function QuizCards({ quizText }) {
  const questions = useMemo(() => parseQuizBlocks(quizText), [quizText]);
  const [revealed, setRevealed] = useState({});
  const [selected, setSelected] = useState({});

  if (!questions.length) {
    return <p className="text-slate-400">No quiz generated yet.</p>;
  }

  return (
    <div className="space-y-3">
      {questions.map((q, idx) => {
        const show = Boolean(revealed[idx]);
        return (
          <motion.div
            key={`${q.question}-${idx}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-800/70 border border-slate-700 rounded-xl p-4"
          >
            <p className="font-medium mb-3">{idx + 1}. {q.question}</p>
            <div className="space-y-2 mb-3">
              {q.options.map((opt) => {
                const picked = selected[idx] === opt.label;
                const isCorrect = q.answer === opt.label;
                const showResult = picked || show;

                let stateClass = "border-slate-600 bg-slate-900/40";
                if (showResult && isCorrect) {
                  stateClass = "border-emerald-400 bg-emerald-500/10";
                } else if (picked && !isCorrect) {
                  stateClass = "border-rose-400 bg-rose-500/10";
                }

                return (
                  <button
                  key={`${idx}-${opt.label}`}
                  onClick={() =>
                    setSelected((prev) => ({
                      ...prev,
                      [idx]: opt.label
                    }))
                  }
                  className={`w-full text-left rounded-lg px-3 py-2 border transition ${stateClass}`}
                >
                  <span className="font-semibold mr-2">{opt.label})</span>
                  <span>{opt.text}</span>
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => setRevealed((prev) => ({ ...prev, [idx]: !prev[idx] }))}
              className="rounded-lg bg-gradient-to-r from-teal-500 to-cyan-600 px-3 py-1.5 text-sm font-semibold text-slate-950"
            >
              {show ? "Hide Answer" : "Reveal Answer"}
            </button>
            {selected[idx] && q.answer && (
              <p
                className={`mt-2 text-sm ${
                  selected[idx] === q.answer ? "text-emerald-300" : "text-rose-300"
                }`}
              >
                {selected[idx] === q.answer
                  ? "Correct answer selected."
                  : `Wrong answer selected. Correct: ${q.answer}`}
              </p>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
