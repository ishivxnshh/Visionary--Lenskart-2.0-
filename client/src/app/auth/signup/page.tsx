"use client";

import { useState } from "react";
import Link from "next/link";

export default function SignUpPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (termsAccepted) {
      window.location.href = "/account";
    }
  };

  const passwordLength = password.length;
  let strengthLabel = "Weak";
  let strengthColor = "bg-red-400";
  if (passwordLength > 8) {
    strengthLabel = "Strong";
    strengthColor = "bg-[#10b981]";
  } else if (passwordLength > 4) {
    strengthLabel = "Medium";
    strengthColor = "bg-[#e9c349]";
  }

  return (
    <div className="min-h-screen pt-28 pb-20 px-5 flex items-center justify-center bg-[#091421] relative overflow-hidden">
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#8bd6b6]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-[#e9c349]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <Link href="/" className="text-[36px] font-bold text-[#d9e3f6] tracking-tight hover:text-[#8bd6b6] transition-colors inline-block mb-3">
            Visionary
          </Link>
          <h1 className="text-[28px] font-semibold text-[#d9e3f6] tracking-tight">Create Account</h1>
          <p className="text-[14px] text-[#bec9c2] mt-1">Join Visionary for personalized optical care & early drops</p>
        </div>

        <div className="glass-card rounded-2xl p-8 space-y-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[12px] font-semibold text-[#bec9c2] uppercase tracking-wider mb-2">
                Full Name
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#bec9c2] text-[20px]">
                  person
                </span>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Elena Vance"
                  required
                  className="w-full bg-[#16202e] border border-[#3f4944] rounded-xl pl-12 pr-4 py-3.5 text-[15px] text-[#d9e3f6] focus:outline-none focus:border-[#8bd6b6] transition-colors placeholder-[#bec9c2]/40"
                />
              </div>
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[#bec9c2] uppercase tracking-wider mb-2">
                Email Address
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#bec9c2] text-[20px]">
                  mail
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="elena@example.com"
                  required
                  className="w-full bg-[#16202e] border border-[#3f4944] rounded-xl pl-12 pr-4 py-3.5 text-[15px] text-[#d9e3f6] focus:outline-none focus:border-[#8bd6b6] transition-colors placeholder-[#bec9c2]/40"
                />
              </div>
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[#bec9c2] uppercase tracking-wider mb-2">
                Password
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#bec9c2] text-[20px]">
                  lock
                </span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 8 characters"
                  required
                  className="w-full bg-[#16202e] border border-[#3f4944] rounded-xl pl-12 pr-4 py-3.5 text-[15px] text-[#d9e3f6] focus:outline-none focus:border-[#8bd6b6] transition-colors placeholder-[#bec9c2]/40"
                />
              </div>
              {password && (
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex-1 h-1 bg-[#2b3544] rounded-full overflow-hidden">
                    <div className={`h-full ${strengthColor} transition-all duration-300`} style={{ width: `${Math.min(100, passwordLength * 12.5)}%` }} />
                  </div>
                  <span className="text-[11px] text-[#bec9c2] font-semibold">{strengthLabel}</span>
                </div>
              )}
            </div>

            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="terms"
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
                required
                className="mt-1 w-4 h-4 rounded border-[#3f4944] text-[#10b981] focus:ring-[#8bd6b6]"
              />
              <label htmlFor="terms" className="text-[13px] text-[#bec9c2] leading-relaxed cursor-pointer">
                I agree to the{" "}
                <a href="#" className="text-[#8bd6b6] hover:underline">Terms of Service</a>{" "}
                and{" "}
                <a href="#" className="text-[#8bd6b6] hover:underline">Privacy Policy</a>.
              </label>
            </div>

            <button
              type="submit"
              disabled={!termsAccepted}
              className="emerald-gradient-btn w-full py-4 rounded-xl text-[#003828] text-[14px] font-semibold tracking-[0.05em] flex items-center justify-center gap-2 disabled:opacity-50"
            >
              Create Account
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </form>

          <div className="text-center pt-2 border-t border-[#3f4944]/30">
            <p className="text-[13px] text-[#bec9c2]">
              Already have an account?{" "}
              <Link href="/auth/signin" className="text-[#8bd6b6] font-semibold hover:underline">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
