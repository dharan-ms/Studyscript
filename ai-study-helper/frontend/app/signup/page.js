"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "../../lib/api";
import SiteName from "../../components/SiteName";
import { SITE_NAME } from "../../lib/site";

export default function SignupPage() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      router.replace("/dashboard");
      return;
    }
    setChecking(false);
  }, [router]);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const { data } = await api.post("/auth/signup", form);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      router.push("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    }
  };

  if (checking) {
    return (
      <div className="min-h-[100dvh] grid place-items-center bg-slate-950 text-slate-400 text-sm">
        Loading…
      </div>
    );
  }

  return (
    <main className="relative flex min-h-[100dvh] flex-col lg:flex-row">
      <div className="pointer-events-none absolute inset-0 z-0">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
          src="/videos/login-bg.mp4"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/85 via-slate-950/70 to-teal-950/50 backdrop-blur-[3px]" aria-hidden />
      </div>

      <div className="pointer-events-auto absolute left-4 top-4 z-[60] sm:left-6 sm:top-6">
        <SiteName href="/" />
      </div>

      <section className="relative z-10 hidden flex-1 flex-col justify-end gap-8 p-10 pb-16 pl-12 lg:flex lg:max-w-[46%] xl:pl-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-teal-300/80">Study smarter</p>
          <h2 className="mt-4 max-w-lg text-4xl font-bold leading-tight tracking-tight text-white xl:text-5xl">
            Start your workspace on {SITE_NAME}
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-slate-300/90">
            Summaries, quizzes, flashcards, and chat — create an account and keep learning in flow.
          </p>
        </div>
      </section>

      <section className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 py-16 pt-20 lg:items-end lg:justify-center lg:pr-10 xl:pr-20">
        <div className="relative w-full max-w-[400px]">
          <div className="pointer-events-none absolute -left-20 -top-24 h-56 w-56 rounded-full bg-teal-400/25 blur-3xl" aria-hidden />
          <div className="pointer-events-none absolute -bottom-12 -right-12 h-48 w-48 rounded-full bg-cyan-500/20 blur-3xl" aria-hidden />

          <form
            onSubmit={submit}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-950/55 p-8 shadow-[0_24px_80px_-12px_rgba(0,0,0,0.65)] backdrop-blur-2xl sm:p-9"
          >
            <div
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-teal-400 via-cyan-400 to-emerald-400"
              aria-hidden
            />

            <div className="pt-1 lg:hidden">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-300/90">{SITE_NAME}</p>
              <h1 className="mt-2 text-2xl font-bold tracking-tight text-white">Create account</h1>
              <p className="mt-1 text-sm text-slate-400">Join to continue</p>
            </div>

            <div className="hidden lg:block">
              <h1 className="text-xl font-semibold tracking-tight text-white">Create account</h1>
              <p className="mt-1 text-sm text-slate-400">Use your name, email, and a secure password</p>
            </div>

            <div className="mt-8 space-y-5">
              <div>
                <label htmlFor="signup-name" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400">
                  Name
                </label>
                <input
                  id="signup-name"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-[15px] text-white outline-none transition placeholder:text-slate-500 focus:border-teal-400/50 focus:bg-white/[0.09] focus:ring-2 focus:ring-teal-400/25"
                  placeholder="Your name"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div>
                <label htmlFor="signup-email" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400">
                  Email
                </label>
                <input
                  id="signup-email"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-[15px] text-white outline-none transition placeholder:text-slate-500 focus:border-teal-400/50 focus:bg-white/[0.09] focus:ring-2 focus:ring-teal-400/25"
                  placeholder="you@example.com"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div>
                <label htmlFor="signup-password" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="signup-password"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 pr-12 text-[15px] text-white outline-none transition placeholder:text-slate-500 focus:border-teal-400/50 focus:bg-white/[0.09] focus:ring-2 focus:ring-teal-400/25"
                    placeholder="••••••••"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-slate-200"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                        />
                      </svg>
                    ) : (
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">{error}</p>
              )}

              <button
                type="submit"
                className="w-full rounded-full bg-gradient-to-r from-teal-500 via-cyan-500 to-emerald-500 py-3.5 text-base font-semibold text-slate-950 shadow-lg shadow-teal-900/30 transition hover:brightness-105 active:scale-[0.99]"
              >
                Continue
              </button>
            </div>

            <p className="mt-8 text-center text-sm text-slate-400">
              Already have an account?{" "}
              <a
                href="/"
                className="font-semibold text-teal-300 underline decoration-teal-500/40 underline-offset-4 transition hover:text-teal-200"
              >
                Sign in
              </a>
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}
