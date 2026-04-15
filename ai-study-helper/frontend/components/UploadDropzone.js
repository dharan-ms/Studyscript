"use client";

import { useRef } from "react";
import { motion } from "framer-motion";

export default function UploadDropzone({ onUpload, loading }) {
  const inputRef = useRef(null);

  const handleFile = async (file) => {
    if (!file) return;
    await onUpload(file);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-2xl border border-dashed border-teal-500/35 bg-slate-950/40 p-8 text-center shadow-[0_8px_40px_-12px_rgba(0,0,0,0.45)] backdrop-blur-xl"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        handleFile(e.dataTransfer.files?.[0]);
      }}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-400/50 to-transparent"
        aria-hidden
      />
      <p className="text-base font-semibold text-slate-100">Drop a PDF, image, or text file</p>
      <p className="mt-1.5 text-sm text-slate-400">or choose one from your device</p>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={loading}
        className="mt-6 rounded-full bg-gradient-to-r from-teal-500 via-cyan-500 to-emerald-500 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-teal-900/25 transition hover:brightness-105 disabled:opacity-50"
      >
        {loading ? "Uploading…" : "Choose file"}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.txt,image/*"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
    </motion.div>
  );
}
