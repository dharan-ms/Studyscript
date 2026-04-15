"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import api from "../lib/api";

export default function ChatPanel({ documentId }) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const send = async () => {
    if (!message.trim() || !documentId) return;
    const outgoing = message;
    setMessage("");
    setMessages((prev) => [...prev, { role: "user", text: outgoing }]);
    setLoading(true);
    try {
      const { data } = await api.post("/chat", { documentId, message: outgoing });
      setMessages((prev) => [...prev, { role: "assistant", text: data.reply }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lux-panel lux-shimmer overflow-hidden rounded-2xl">
      <div className="border-b border-amber-200/10 px-4 py-3 sm:px-5">
        <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-amber-100/85">Chat</h3>
        <p className="mt-0.5 text-xs text-slate-400/75">Ask questions about the selected document</p>
      </div>
      <div className="p-4 sm:p-5">
        <div className="mb-4 max-h-56 space-y-2 overflow-y-auto">
          {messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`rounded-xl border px-3 py-2 text-sm ${
                msg.role === "user"
                  ? "ml-6 border-amber-300/30 bg-amber-500/12 text-amber-50"
                  : "mr-6 border-white/10 bg-white/[0.04] text-slate-200"
              }`}
            >
              {msg.text}
            </motion.div>
          ))}
          {loading && <p className="text-sm text-slate-400/75">Thinking…</p>}
        </div>
        <div className="flex gap-2">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-2.5 text-sm text-slate-100 outline-none placeholder:text-slate-500 focus:border-amber-200/45 focus:ring-2 focus:ring-amber-200/20"
            placeholder="Ask a question…"
          />
          <button
            type="button"
            onClick={send}
            className="shrink-0 rounded-xl border border-amber-200/45 bg-gradient-to-r from-[#4a3616]/95 via-[#6a4a1a]/92 to-[#8b6122]/88 px-5 py-2.5 text-sm font-semibold text-amber-50 transition hover:brightness-105"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
