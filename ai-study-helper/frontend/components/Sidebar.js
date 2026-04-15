"use client";

import { motion } from "framer-motion";

export default function Sidebar({ documents, onSelect, selectedId }) {
  return (
    <aside className="w-full rounded-2xl border border-white/10 bg-slate-950/45 p-4 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.45)] backdrop-blur-xl lg:w-72">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-300/85">Library</h2>
        <span className="rounded-md bg-white/5 px-2 py-0.5 text-xs font-medium text-slate-400">{documents.length}</span>
      </div>
      <div className="max-h-[70vh] space-y-2 overflow-y-auto pr-1">
        {documents.length === 0 && <p className="text-sm text-slate-500">No files yet — upload to begin.</p>}
        {documents.map((doc) => {
          const active = selectedId === doc._id;
          return (
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              key={doc._id}
              type="button"
              onClick={() => onSelect(doc)}
              className={`w-full rounded-xl border px-3 py-3 text-left transition ${
                active
                  ? "border-teal-400/45 bg-gradient-to-r from-teal-500/20 to-cyan-600/10 shadow-[0_0_24px_-8px_rgba(45,212,191,0.35)]"
                  : "border-transparent bg-white/[0.04] hover:border-white/10 hover:bg-white/[0.07]"
              }`}
            >
              <p className="truncate text-sm font-medium text-slate-100">{doc.fileName}</p>
              <p className="mt-1 text-xs text-slate-500">{new Date(doc.createdAt).toLocaleString()}</p>
            </motion.button>
          );
        })}
      </div>
    </aside>
  );
}
