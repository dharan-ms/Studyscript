"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const parseFlashcards = (flashcardsText = "") =>
  flashcardsText
    .split("\n")
    .filter((line) => line.trim())
    .map((line) => line.replace(/^\d+\.\s*/, ""));

export default function FlashcardDeck({ flashcards }) {
  const cards = parseFlashcards(flashcards);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  if (!cards.length) return <p className="text-slate-400">No flashcards yet.</p>;

  return (
    <div className="space-y-4">
      <motion.div
        whileHover={{ scale: 1.01 }}
        onClick={() => setFlipped((v) => !v)}
        className="min-h-36 cursor-pointer rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm"
      >
        <p className="text-xs text-slate-400 mb-2">Tap to flip</p>
        <p>{flipped ? cards[index].split("A:")[1] || cards[index] : cards[index].split("A:")[0]}</p>
      </motion.div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => {
            setFlipped(false);
            setIndex((prev) => (prev - 1 + cards.length) % cards.length);
          }}
          className="rounded-lg border border-white/15 bg-white/[0.06] px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/[0.1]"
        >
          Prev
        </button>
        <button
          type="button"
          onClick={() => {
            setFlipped(false);
            setIndex((prev) => (prev + 1) % cards.length);
          }}
          className="rounded-lg bg-gradient-to-r from-teal-500 to-cyan-600 px-3 py-2 text-sm font-semibold text-slate-950"
        >
          Next
        </button>
      </div>
    </div>
  );
}
