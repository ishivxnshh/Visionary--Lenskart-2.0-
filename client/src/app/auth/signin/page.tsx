"use client";

import { useState } from "react";
import Link from "next/link";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = "/account";
  };

  return (
    <div className="min-h-screen pt-28 pb-20 px-5 flex items-center justify-center bg-[#091421] relative overflow-hidden">
      {/* Background Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#8bd6b6]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#e9c349]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <Link href="/" className="text-[36px] font-bold text-[#d9e3f6] tracking-tight hover:text-[#8bd6b6] transition-colors inline-block mb-3">
            Visionary
          </Link>
          <h1 className="text-[28px] font-semibold text-[#d9e3f6] tracking-tight">Welcome Back</h1>
          <p className="text-[14px] text-[#bec9c2] mt-1">Sign in to access your prescriptions and orders</p>
        </div>

        <div className="glass-card rounded-2xl p-8 space-y-6">
          <form onSubmit={handleSubmit} className="space-y-5">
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
                  placeholder="name@example.com"
                  required
                  className="w-full bg-[#16202e] border border-[#3f4944] rounded-xl pl-12 pr-4 py-3.5 text-[15px] text-[#d9e3f6] focus:outline-none focus:border-[#8bd6b6] transition-colors placeholder-[#bec9c2]/40"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-[12px] font-semibold text-[#bec9c2] uppercase tracking-wider">
                  Password
                </label>
                <Link href="/auth/reset-password" className="text-[12px] text-[#8bd6b6] hover:underline font-medium">
                  Forgot?
                </Link>
              </div>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#bec9c2] text-[20px]">
                  lock
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-[#16202e] border border-[#3f4944] rounded-xl pl-12 pr-12 py-3.5 text-[15px] text-[#d9e3f6] focus:outline-none focus:border-[#8bd6b6] transition-colors placeholder-[#bec9c2]/40"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#bec9c2] hover:text-[#d9e3f6] transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {showPassword ? "visibility_off" : "visibility"}
                  </span>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-[#3f4944] text-[#10b981] focus:ring-[#8bd6b6]"
                />
                <span className="text-[13px] text-[#bec9c2]">Remember this device</span>
              </label>
            </div>

            <button
              type="submit"
              className="emerald-gradient-btn w-full py-4 rounded-xl text-[#003828] text-[14px] font-semibold tracking-[0.05em] flex items-center justify-center gap-2"
            >
              Sign In
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </form>

          <div className="relative my-6 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#3f4944]/40" />
            </div>
            <span className="relative px-4 bg-[#091421] text-[12px] text-[#bec9c2] font-medium uppercase tracking-wider">
              Or continue with
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button className="glass-card py-3 rounded-xl flex items-center justify-center gap-2 text-[14px] text-[#d9e3f6] hover:bg-white/5 transition-all">
              <span className="font-semibold text-[13px]">Google</span>
            </button>
            <button className="glass-card py-3 rounded-xl flex items-center justify-center gap-2 text-[14px] text-[#d9e3f6] hover:bg-white/5 transition-all">
              <span className="font-semibold text-[13px]">Apple</span>
            </button>
          </div>

          <div className="text-center pt-2">
            <p className="text-[13px] text-[#bec9c2]">
              Don&apos;t have an account?{" "}
              <Link href="/auth/signup" className="text-[#8bd6b6] font-semibold hover:underline">
                Create one now
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
