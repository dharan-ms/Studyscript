"use client";

import { motion } from "framer-motion";

export default function Sidebar({ documents, onSelect, selectedId, onNewEmpty }) {
  return (
    <aside className="w-full rounded-2xl border border-amber-200/15 bg-gradient-to-br from-[#070708]/88 via-[#0a0a0d]/82 to-[#121216]/72 p-4 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.75)] backdrop-blur-xl lg:w-72">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-100/90">Library</h2>
        <span className="rounded-md border border-amber-200/15 bg-white/[0.03] px-2 py-0.5 text-xs font-medium text-amber-100/70">{documents.length}</span>
      </div>
      <button
        type="button"
        onClick={onNewEmpty}
        className="mb-3 w-full rounded-xl border border-dashed border-amber-300/35 bg-amber-200/[0.05] px-3 py-2 text-left text-xs font-semibold uppercase tracking-[0.14em] text-amber-100/90 transition hover:bg-amber-200/[0.09]"
      >
        + New Empty Doc
      </button>
      <div className="max-h-[70vh] space-y-2 overflow-y-auto pr-1">
        {documents.length === 0 && <p className="text-sm text-slate-400/80">No files yet — upload to begin.</p>}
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
                  ? "border-amber-300/40 bg-gradient-to-r from-amber-500/16 to-yellow-300/8 shadow-[0_0_24px_-12px_rgba(251,191,36,0.5)]"
                  : "border-transparent bg-white/[0.03] hover:border-amber-200/15 hover:bg-white/[0.06]"
              }`}
            >
              <p className="truncate text-sm font-medium text-slate-100">{doc.fileName}</p>
              <p className="mt-1 text-xs text-slate-400/75">{new Date(doc.createdAt).toLocaleString()}</p>
            </motion.button>
          );
        })}
      </div>
    </aside>
  );
}
