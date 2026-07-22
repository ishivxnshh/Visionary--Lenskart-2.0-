"use client";
import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section className="py-40 px-5 md:px-20 bg-[#faf9f5]">
      <div className="glass-panel rounded-[36px] p-12 md:p-24 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12 max-w-[1440px] mx-auto border border-slate-200 shadow-xl bg-white">
        {/* Glow orb */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#059669]/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#d97706]/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

        {/* Text */}
        <div className="max-w-xl relative z-10 text-center md:text-left space-y-4">
          <span className="text-[#b45309] text-[12px] font-bold uppercase tracking-[0.3em] block">
            Inner Circle
          </span>
          <h2 className="text-[40px] font-bold text-[#0f172a] tracking-tight">
            Join the Collective
          </h2>
          <p className="text-[18px] text-[#475569] leading-relaxed font-medium">
            Be the first to access our quarterly collections and exclusive invitations to our
            private viewing events.
          </p>
        </div>

        {/* Form */}
        <div className="w-full max-w-md relative z-10">
          {submitted ? (
            <div className="glass-card p-8 rounded-2xl text-center border border-emerald-200 bg-emerald-50/50">
              <span className="material-symbols-outlined text-[#059669] text-[48px] mb-4 block icon-filled">
                check_circle
              </span>
              <p className="text-[18px] text-[#0f172a] font-bold">You&apos;re on the list.</p>
              <p className="text-[14px] text-[#475569] mt-2">
                Watch your inbox for exclusive drops.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="w-full bg-[#f8fafc] border border-slate-300 rounded-xl px-6 py-4 text-[#0f172a] focus:outline-none focus:border-[#059669] transition-colors text-[16px] placeholder:text-slate-400 font-medium"
                />
              </div>
              <button
                type="submit"
                className="emerald-gradient-btn px-8 py-4 rounded-xl text-white text-[14px] font-semibold tracking-[0.05em] shadow-lg shadow-[#059669]/20"
              >
                Subscribe to Newsletter
              </button>
              <p className="text-[11px] text-slate-500 text-center">
                By subscribing, you agree to our Privacy Policy and Terms of Service.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
