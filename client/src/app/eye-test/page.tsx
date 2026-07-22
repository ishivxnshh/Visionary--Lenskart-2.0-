"use client";

import { useState } from "react";
import Link from "next/link";

const EYE_TEST_STEPS = [
  {
    id: "intro",
    title: "Online Eye Test",
    description: "A quick 5-step screening to check your vision. This is not a replacement for a professional eye exam.",
  },
  {
    id: "distance",
    title: "Step 1: Distance Check",
    description: "Position yourself 50cm away from your screen. Cover your left eye.",
    chart: ["E", "FP", "TOZ", "LPED", "PECFD"],
  },
  {
    id: "near",
    title: "Step 2: Near Vision",
    description: "Hold this text at arm's length and tell us which line you can read comfortably.",
    chart: ["Large Text Here", "Medium Sized Text", "Smaller Text Line", "Very Small Text", "Tiny text"],
  },
  {
    id: "color",
    title: "Step 3: Color Perception",
    description: "What number do you see in the circle below?",
  },
  {
    id: "result",
    title: "Your Vision Summary",
    description: "Based on your responses, here are our recommendations.",
  },
];

export default function EyeTestPage() {
  const [step, setStep] = useState(0);
  const [readLine, setReadLine] = useState<number | null>(null);

  const currentStep = EYE_TEST_STEPS[step];
  const progress = (step / (EYE_TEST_STEPS.length - 1)) * 100;

  return (
    <div className="min-h-screen pt-32 pb-20 px-5 md:px-20 max-w-3xl mx-auto">
      {/* Progress bar */}
      {step > 0 && step < EYE_TEST_STEPS.length - 1 && (
        <div className="mb-10">
          <div className="flex justify-between text-[12px] text-[#bec9c2] mb-2">
            <span>Step {step} of {EYE_TEST_STEPS.length - 2}</span>
            <span>{Math.round(progress)}% complete</span>
          </div>
          <div className="h-1.5 bg-[#2b3544] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#065f46] to-[#10b981] rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Step 0: Intro */}
      {step === 0 && (
        <div className="text-center py-20">
          <div className="w-24 h-24 rounded-full bg-[#065f46]/20 border border-[#8bd6b6]/30 flex items-center justify-center mx-auto mb-8">
            <span className="material-symbols-outlined text-[#8bd6b6] text-[48px]">visibility</span>
          </div>
          <h1 className="text-[56px] font-bold text-[#d9e3f6] mb-6 tracking-tight">Online Eye Test</h1>
          <p className="text-[18px] text-[#bec9c2] mb-4 leading-relaxed">
            Our quick 5-step vision screening will give you an indication of your eyesight strength.
            Find the perfect frames for your prescription.
          </p>
          <p className="text-[14px] text-[#bec9c2]/60 mb-12">
            This is not a substitute for a professional eye examination.
          </p>

          <div className="grid grid-cols-3 gap-6 mb-12">
            {[
              { icon: "timer", label: "5 minutes", desc: "Quick screening" },
              { icon: "devices", label: "Any Device", desc: "Desktop or phone" },
              { icon: "verified_user", label: "Safe", desc: "100% online" },
            ].map((feat) => (
              <div key={feat.label} className="glass-card p-6 rounded-xl text-center">
                <span className="material-symbols-outlined text-[#8bd6b6] text-[32px] mb-3 block">{feat.icon}</span>
                <p className="text-[14px] font-semibold text-[#d9e3f6]">{feat.label}</p>
                <p className="text-[12px] text-[#bec9c2]">{feat.desc}</p>
              </div>
            ))}
          </div>

          <button
            onClick={() => setStep(1)}
            className="emerald-glow-btn px-12 py-5 rounded-xl text-[#003828] text-[14px] font-semibold flex items-center gap-2 mx-auto"
          >
            Start Eye Test
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
      )}

      {/* Steps 1–2: Chart */}
      {(step === 1 || step === 2) && (
        <div className="glass-card rounded-2xl p-10 text-center">
          <h2 className="text-[32px] font-semibold text-[#d9e3f6] mb-3">{currentStep.title}</h2>
          <p className="text-[16px] text-[#bec9c2] mb-10">{currentStep.description}</p>

          {/* Chart */}
          <div className="space-y-4 mb-10">
            {(currentStep.chart || []).map((line, i) => (
              <button
                key={i}
                onClick={() => setReadLine(i)}
                className={`w-full py-4 rounded-xl border transition-all font-mono ${
                  readLine === i
                    ? "border-[#8bd6b6] bg-[#8bd6b6]/10 text-[#8bd6b6]"
                    : "border-[#3f4944]/30 text-[#d9e3f6] hover:border-[#8bd6b6]/50"
                }`}
                style={{ fontSize: `${24 - i * 3}px` }}
              >
                {line}
              </button>
            ))}
          </div>

          <p className="text-[14px] text-[#bec9c2] mb-8">
            Click the last line you can read clearly.
          </p>

          <div className="flex gap-3">
            <button onClick={() => setStep((s) => s - 1)} className="flex-1 py-3.5 border border-[#3f4944] rounded-xl text-[14px] font-semibold hover:bg-white/5 transition-all">
              Back
            </button>
            <button
              onClick={() => setStep((s) => s + 1)}
              disabled={readLine === null}
              className="flex-[2] emerald-gradient-btn py-3.5 rounded-xl text-[#003828] text-[14px] font-semibold disabled:opacity-50 flex items-center justify-center gap-2"
            >
              Continue
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Color */}
      {step === 3 && (
        <div className="glass-card rounded-2xl p-10 text-center">
          <h2 className="text-[32px] font-semibold text-[#d9e3f6] mb-3">{currentStep.title}</h2>
          <p className="text-[16px] text-[#bec9c2] mb-10">{currentStep.description}</p>

          {/* Ishihara-style mockup */}
          <div className="w-64 h-64 rounded-full mx-auto mb-8 relative overflow-hidden"
            style={{
              background: "radial-gradient(circle, #10b981 30%, #065f46 60%, #8bd6b6 80%)",
            }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[80px] font-bold text-[#003828]/60">74</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-8">
            {["6", "74", "14", "8", "None", "42"].map((opt) => (
              <button key={opt} className="py-3 border border-[#3f4944]/30 rounded-xl text-[16px] font-medium text-[#d9e3f6] hover:border-[#8bd6b6] hover:text-[#8bd6b6] transition-all">
                {opt}
              </button>
            ))}
          </div>

          <div className="flex gap-3">
            <button onClick={() => setStep((s) => s - 1)} className="flex-1 py-3.5 border border-[#3f4944] rounded-xl text-[14px] font-semibold hover:bg-white/5 transition-all">Back</button>
            <button onClick={() => setStep(4)} className="flex-[2] emerald-gradient-btn py-3.5 rounded-xl text-[#003828] text-[14px] font-semibold">Continue</button>
          </div>
        </div>
      )}

      {/* Step 4: Results */}
      {step === 4 && (
        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-10 text-center">
            <div className="w-20 h-20 rounded-full bg-[#8bd6b6]/20 border border-[#8bd6b6]/40 flex items-center justify-center mx-auto mb-6">
              <span className="material-symbols-outlined text-[#8bd6b6] text-[40px] icon-filled">check_circle</span>
            </div>
            <h2 className="text-[40px] font-semibold text-[#d9e3f6] mb-3">Vision Summary</h2>
            <p className="text-[16px] text-[#bec9c2]">Based on your screening responses</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label: "Distance Vision", value: "Mild Myopia", icon: "distance" },
              { label: "Near Vision", value: "Normal", icon: "zoom_in" },
              { label: "Color Vision", value: "Normal", icon: "palette" },
            ].map((result) => (
              <div key={result.label} className="glass-card p-6 rounded-xl text-center">
                <span className="material-symbols-outlined text-[#8bd6b6] text-[32px] mb-3 block">{result.icon}</span>
                <p className="text-[12px] text-[#bec9c2] uppercase tracking-wider mb-1">{result.label}</p>
                <p className="text-[18px] font-semibold text-[#d9e3f6]">{result.value}</p>
              </div>
            ))}
          </div>

          <div className="glass-card rounded-2xl p-8 border border-[#e9c349]/20 bg-[#e9c349]/5">
            <div className="flex items-start gap-4">
              <span className="material-symbols-outlined text-[#e9c349] text-[24px] flex-shrink-0">info</span>
              <p className="text-[16px] text-[#bec9c2]">
                This screening suggests you may benefit from corrective lenses for distance viewing.
                We strongly recommend a full professional eye examination for accurate prescription.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/shop?filter=blue-light" className="flex-1 glass-card py-4 rounded-xl text-[14px] font-semibold text-center hover:bg-white/5 transition-all">
              Browse Blue Light Frames
            </Link>
            <Link href="/shop" className="flex-1 emerald-gradient-btn py-4 rounded-xl text-[#003828] text-[14px] font-semibold text-center">
              Shop Prescription Frames
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
