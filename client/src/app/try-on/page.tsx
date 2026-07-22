"use client";

import { useState } from "react";
import Link from "next/link";
import { PRODUCTS } from "@/lib/mock-data";

export default function TryOnPage() {
  const [selectedFrame, setSelectedFrame] = useState(0);
  const [cameraActive, setCameraActive] = useState(false);

  return (
    <div className="min-h-screen pt-20 bg-[#091421]">
      {/* Hero */}
      <div className="relative h-screen flex flex-col">
        {/* Camera / AR Viewport */}
        <div className="flex-1 relative bg-[#050f1c] flex items-center justify-center overflow-hidden">
          {/* Ambient glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#065f46]/10 via-transparent to-[#091421]" />

          {cameraActive ? (
            <div className="relative w-full h-full">
              {/* Simulated AR overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-72 h-40 border-2 border-dashed border-[#8bd6b6]/40 rounded-3xl mx-auto mb-4 flex items-center justify-center">
                    <span className="material-symbols-outlined text-[#8bd6b6] text-[48px]">face</span>
                  </div>
                  {/* Simulated eyewear overlay line */}
                  <div className="flex items-center justify-center gap-8">
                    <div className="w-24 h-16 border-2 border-[#fef3c7] rounded-xl opacity-70" />
                    <div className="w-8 h-2 border-t-2 border-[#fef3c7] opacity-70" />
                    <div className="w-24 h-16 border-2 border-[#fef3c7] rounded-xl opacity-70" />
                  </div>
                </div>
              </div>

              {/* AR HUD */}
              <div className="absolute top-8 left-8 flex flex-col gap-2">
                <div className="glass-panel px-4 py-2 rounded-lg flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#10b981] rounded-full animate-pulse" />
                  <span className="text-[12px] font-semibold text-[#8bd6b6]">AR ACTIVE</span>
                </div>
                <div className="glass-panel px-4 py-2 rounded-lg">
                  <span className="text-[12px] text-[#bec9c2]">{PRODUCTS[selectedFrame].name}</span>
                </div>
              </div>

              {/* Controls */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-4">
                <button className="w-14 h-14 rounded-full glass-panel flex items-center justify-center text-[#bec9c2] hover:text-[#8bd6b6] transition-colors">
                  <span className="material-symbols-outlined">flip_camera_ios</span>
                </button>
                <button className="w-16 h-16 rounded-full bg-[#8bd6b6] flex items-center justify-center text-[#003828] shadow-lg shadow-[#8bd6b6]/20">
                  <span className="material-symbols-outlined text-[28px]">camera</span>
                </button>
                <button className="w-14 h-14 rounded-full glass-panel flex items-center justify-center text-[#bec9c2] hover:text-[#8bd6b6] transition-colors">
                  <span className="material-symbols-outlined">share</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center relative z-10 px-6">
              <div className="w-32 h-32 rounded-full bg-[#065f46]/20 border border-[#8bd6b6]/30 flex items-center justify-center mx-auto mb-8 animate-float">
                <span className="material-symbols-outlined text-[#8bd6b6] text-[64px]">view_in_ar</span>
              </div>
              <h1 className="text-[40px] md:text-[56px] font-bold text-[#d9e3f6] mb-4 tracking-tight">
                Virtual Try-On
              </h1>
              <p className="text-[18px] text-[#bec9c2] max-w-md mx-auto mb-10">
                See exactly how every frame fits your face using augmented reality — no guessing required.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setCameraActive(true)}
                  className="emerald-glow-btn px-10 py-4 rounded-xl text-[#003828] text-[14px] font-semibold flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined">videocam</span>
                  Start AR Try-On
                </button>
                <button className="glass-card px-10 py-4 rounded-xl text-[#d9e3f6] text-[14px] font-semibold flex items-center justify-center gap-2 hover:bg-white/5 transition-all">
                  <span className="material-symbols-outlined">photo_camera</span>
                  Upload Photo
                </button>
              </div>

              {/* Features */}
              <div className="flex flex-wrap justify-center gap-6 mt-16">
                {[
                  { icon: "face", label: "Face Mapping" },
                  { icon: "3d_rotation", label: "360° View" },
                  { icon: "compare", label: "Side-by-Side" },
                  { icon: "share", label: "Share Look" },
                ].map((feat) => (
                  <div key={feat.label} className="glass-card px-5 py-3 rounded-xl flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#8bd6b6] text-[18px]">{feat.icon}</span>
                    <span className="text-[14px] text-[#d9e3f6] font-medium">{feat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Frame selector strip */}
        <div className="glass-nav border-t border-white/5 py-6 px-5 md:px-20">
          <div className="flex items-center gap-6">
            <span className="text-[12px] font-semibold text-[#bec9c2] uppercase tracking-wider flex-shrink-0">
              Select Frame
            </span>
            <div className="flex gap-4 overflow-x-auto hide-scrollbar">
              {PRODUCTS.slice(0, 6).map((product, i) => (
                <button
                  key={product.id}
                  onClick={() => setSelectedFrame(i)}
                  className={`flex-shrink-0 flex flex-col items-center gap-2 p-2 rounded-xl transition-all ${
                    selectedFrame === i
                      ? "bg-[#065f46]/30 border border-[#8bd6b6]/40"
                      : "hover:bg-white/5 border border-transparent"
                  }`}
                >
                  <div className="w-16 h-12 overflow-hidden">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-[11px] text-[#bec9c2] whitespace-nowrap">{product.name}</span>
                </button>
              ))}
            </div>
            <Link
              href={`/shop/${PRODUCTS[selectedFrame].id}`}
              className="flex-shrink-0 emerald-gradient-btn px-5 py-2.5 rounded-xl text-[#003828] text-[13px] font-semibold whitespace-nowrap"
            >
              Buy This Frame
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
