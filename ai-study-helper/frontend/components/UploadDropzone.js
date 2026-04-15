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
      className="relative overflow-hidden rounded-2xl border border-dashed border-amber-200/25 bg-gradient-to-br from-[#080809]/86 via-[#0b0b0e]/82 to-[#151518]/68 p-8 text-center shadow-[0_12px_42px_-18px_rgba(0,0,0,0.75)] backdrop-blur-xl"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        handleFile(e.dataTransfer.files?.[0]);
      }}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-300/60 to-transparent"
        aria-hidden
      />
      <p className="text-base font-semibold text-amber-50">Drop a PDF, image, or text file</p>
      <p className="mt-1.5 text-sm text-slate-300/80">or choose one from your device</p>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={loading}
        className="mt-6 rounded-full border border-amber-200/40 bg-gradient-to-b from-amber-200/18 to-amber-100/8 px-6 py-2.5 text-sm font-semibold text-amber-100 shadow-[0_8px_24px_-12px_rgba(251,191,36,0.55)] transition hover:border-amber-100/60 hover:from-amber-200/26 hover:to-amber-100/14 hover:text-white disabled:opacity-50"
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
