"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import api from "../../lib/api";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import UploadDropzone from "../../components/UploadDropzone";
import ResultTabs from "../../components/ResultTabs";

export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [loadingUpload, setLoadingUpload] = useState(false);
  const [loadingProcess, setLoadingProcess] = useState(false);
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const loadDocuments = async () => {
    try {
      const { data } = await api.get("/documents");
      setDocuments(data);
      if (!selectedDoc && data.length) setSelectedDoc(data[0]);
    } catch (error) {
      showToast(error.response?.data?.message || "Failed to load documents");
    }
  };

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");
    if (!token) {
      window.location.href = "/";
      return;
    }
    if (savedUser) setUser(JSON.parse(savedUser));
    loadDocuments();
  }, []);

  const handleUpload = async (file) => {
    setLoadingUpload(true);
    try {
      const form = new FormData();
      form.append("file", file);
      const { data } = await api.post("/upload", form, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      setSelectedDoc(data);
      await loadDocuments();
      showToast("File uploaded and text extracted");
    } catch (error) {
      showToast(error.response?.data?.message || "Upload failed");
    } finally {
      setLoadingUpload(false);
    }
  };

  const processDocument = async () => {
    if (!selectedDoc?._id) return;
    setLoadingProcess(true);
    try {
      const { data } = await api.post("/process", { documentId: selectedDoc._id });
      setSelectedDoc(data);
      await loadDocuments();
      showToast("AI output generated successfully");
    } catch (error) {
      showToast(error.response?.data?.message || "Processing failed");
    } finally {
      setLoadingProcess(false);
    }
  };

  const selectDocument = async (doc) => {
    const { data } = await api.get(`/documents/${doc._id}`);
    setSelectedDoc(data);
  };

  const newEmptyDocument = () => {
    setSelectedDoc(null);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };


  const stats = useMemo(() => {
    const generatedCount = documents.filter((doc) => doc.summary || doc.quiz || doc.keyPoints).length;
    const latest = documents.length ? new Date(documents[0].createdAt).toLocaleDateString() : "No uploads";
    return [
      { label: "Documents", value: String(documents.length).padStart(2, "0") },
      { label: "AI Ready", value: String(generatedCount).padStart(2, "0") },
      { label: "Latest", value: latest }
    ];
  }, [documents]);

  return (
    <div className="relative min-h-[100dvh] bg-[#060a10]">
      <div className="lux-noise pointer-events-none absolute inset-0 z-0">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
          src="/videos/dashboard-bg.mp4"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_-20%,rgba(251,191,36,0.14),transparent_50%),radial-gradient(ellipse_80%_50%_at_100%_50%,rgba(245,158,11,0.08),transparent_45%)]"
          aria-hidden
        />
        <div className="absolute inset-0 bg-slate-950/82 backdrop-blur-[1px]" aria-hidden />
      </div>

      <main className="relative z-10 mx-auto max-w-[1600px] space-y-5 p-4 pb-10 lg:space-y-6 lg:p-6">
        {toast && (
          <div
            className="fixed right-4 top-4 z-50 rounded-xl border border-amber-200/35 bg-slate-950/90 px-4 py-2.5 text-sm font-medium text-amber-100 shadow-lg shadow-amber-900/20 backdrop-blur-md"
            role="status"
          >
            {toast}
          </div>
        )}

        <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
          <Navbar user={user} onLogout={logout} />
        </motion.div>

        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.04 }}
          className="grid grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {stats.map((item) => (
            <div
              key={item.label}
              className="lux-panel lux-shimmer rounded-xl px-4 py-3"
            >
              <p className="text-[0.68rem] uppercase tracking-[0.22em] text-amber-100/65">{item.label}</p>
              <p className="mt-1 truncate text-sm font-semibold text-slate-100">{item.value}</p>
            </div>
          ))}
        </motion.section>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,280px)_1fr] lg:gap-6 xl:grid-cols-[300px_1fr]">
          <motion.div initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35, delay: 0.05 }}>
            <Sidebar
              documents={documents}
              onSelect={selectDocument}
              selectedId={selectedDoc?._id}
              onNewEmpty={newEmptyDocument}
            />
          </motion.div>

          <section className="space-y-5">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.08 }}>
              <UploadDropzone onUpload={handleUpload} loading={loadingUpload} />
            </motion.div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              whileHover={{ scale: 1.005 }}
              onClick={processDocument}
              disabled={loadingProcess || !selectedDoc}
              className="w-full rounded-2xl border border-amber-200/45 bg-gradient-to-r from-[#4a3616]/95 via-[#6a4a1a]/92 to-[#8b6122]/88 px-5 py-3.5 text-center text-base font-semibold text-amber-50 shadow-lg shadow-amber-900/35 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:brightness-100 sm:w-auto sm:min-w-[280px]"
            >
              {loadingProcess ? "Generating…" : "Generate summary, key points & quiz"}
            </motion.button>

            {!selectedDoc ? (
              <div className="rounded-2xl border border-amber-200/15 bg-gradient-to-br from-[#080809]/86 via-[#0b0b0e]/82 to-[#151518]/68 p-6 text-center text-slate-300/80 backdrop-blur-xl">
                Upload a file to get started.
              </div>
            ) : (
              <>
                <ResultTabs document={selectedDoc} />
              </>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
