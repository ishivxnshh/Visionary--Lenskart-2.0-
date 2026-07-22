"use client";

import { useState } from "react";
import Link from "next/link";

export default function ResetPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <div className="min-h-screen pt-28 pb-20 px-5 flex items-center justify-center bg-[#091421] relative overflow-hidden">
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-[#8bd6b6]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <Link href="/" className="text-[36px] font-bold text-[#d9e3f6] tracking-tight hover:text-[#8bd6b6] transition-colors inline-block mb-3">
            Visionary
          </Link>
          <h1 className="text-[28px] font-semibold text-[#d9e3f6] tracking-tight">Reset Password</h1>
          <p className="text-[14px] text-[#bec9c2] mt-1">Enter your email and we&apos;ll send you a recovery link</p>
        </div>

        <div className="glass-card rounded-2xl p-8 space-y-6">
          {submitted ? (
            <div className="text-center py-4 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#8bd6b6]/20 border border-[#8bd6b6]/40 flex items-center justify-center mx-auto">
                <span className="material-symbols-outlined text-[#8bd6b6] text-[32px] icon-filled">mark_email_read</span>
              </div>
              <h2 className="text-[20px] font-semibold text-[#d9e3f6]">Check your email</h2>
              <p className="text-[14px] text-[#bec9c2] leading-relaxed">
                We sent a password reset link to <strong className="text-[#d9e3f6]">{email}</strong>. Please check your inbox and spam folder.
              </p>
              <div className="pt-4">
                <Link href="/auth/signin" className="emerald-gradient-btn w-full py-3.5 rounded-xl text-[#003828] text-[14px] font-semibold inline-block">
                  Back to Sign In
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-[12px] font-semibold text-[#bec9c2] uppercase tracking-wider mb-2">
                  Registered Email
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#bec9c2] text-[20px]">
                    mail
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    required
                    className="w-full bg-[#16202e] border border-[#3f4944] rounded-xl pl-12 pr-4 py-3.5 text-[15px] text-[#d9e3f6] focus:outline-none focus:border-[#8bd6b6] transition-colors placeholder-[#bec9c2]/40"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="emerald-gradient-btn w-full py-4 rounded-xl text-[#003828] text-[14px] font-semibold tracking-[0.05em] flex items-center justify-center gap-2"
              >
                Send Reset Link
                <span className="material-symbols-outlined text-[18px]">send</span>
              </button>
            </form>
          )}

          <div className="text-center pt-2 border-t border-[#3f4944]/30">
            <Link href="/auth/signin" className="text-[13px] text-[#bec9c2] hover:text-[#8bd6b6] transition-colors inline-flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">arrow_back</span>
              Back to Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
