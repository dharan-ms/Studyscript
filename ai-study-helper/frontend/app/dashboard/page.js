"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import api from "../../lib/api";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import UploadDropzone from "../../components/UploadDropzone";
import ResultTabs from "../../components/ResultTabs";
import ChatPanel from "../../components/ChatPanel";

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

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <div className="min-h-[100dvh] bg-[#060a10] bg-[radial-gradient(ellipse_120%_80%_at_50%_-20%,rgba(20,184,166,0.12),transparent_50%),radial-gradient(ellipse_80%_50%_at_100%_50%,rgba(6,182,212,0.06),transparent_45%)]">
      <main className="relative mx-auto max-w-[1600px] space-y-5 p-4 pb-10 lg:space-y-6 lg:p-6">
        {toast && (
          <div
            className="fixed right-4 top-4 z-50 rounded-xl border border-teal-400/30 bg-slate-950/90 px-4 py-2.5 text-sm font-medium text-teal-100 shadow-lg shadow-teal-900/20 backdrop-blur-md"
            role="status"
          >
            {toast}
          </div>
        )}

        <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
          <Navbar user={user} onLogout={logout} />
        </motion.div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,280px)_1fr] lg:gap-6 xl:grid-cols-[300px_1fr]">
          <motion.div initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35, delay: 0.05 }}>
            <Sidebar documents={documents} onSelect={selectDocument} selectedId={selectedDoc?._id} />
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
              className="w-full rounded-2xl border border-teal-500/25 bg-gradient-to-r from-teal-500/90 via-cyan-500/90 to-emerald-600/90 px-5 py-3.5 text-center text-base font-semibold text-slate-950 shadow-lg shadow-teal-900/25 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:brightness-100 sm:w-auto sm:min-w-[280px]"
            >
              {loadingProcess ? "Generating…" : "Generate summary, quiz & flashcards"}
            </motion.button>

            {!selectedDoc ? (
              <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-6 text-center text-slate-500 backdrop-blur-xl">
                Upload a file to get started.
              </div>
            ) : (
              <>
                <ResultTabs document={selectedDoc} />
                <ChatPanel documentId={selectedDoc._id} />
              </>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
