"use client";

import { useState } from "react";
import Link from "next/link";
import { STORE_LOCATIONS } from "@/lib/mock-data";

export default function StoresPage() {
  const [cityFilter, setCityFilter] = useState("all");

  const filteredStores = cityFilter === "all"
    ? STORE_LOCATIONS
    : STORE_LOCATIONS.filter((s) => s.city.toLowerCase().includes(cityFilter.toLowerCase()));

  return (
    <div className="min-h-screen pt-32 pb-24 px-5 md:px-20 max-w-[1440px] mx-auto bg-[#091421]">
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <span className="text-[#e9c349] text-[12px] font-semibold uppercase tracking-[0.3em]">
          Global Presence
        </span>
        <h1 className="text-[44px] md:text-[56px] font-bold text-[#d9e3f6] tracking-tight leading-tight">
          Find an Atelier & Clinic
        </h1>
        <p className="text-[18px] text-[#bec9c2] leading-relaxed">
          Experience our physical viewing suites, custom titanium fitting labs, and optometry clinics worldwide.
        </p>
      </div>

      {/* City Filters */}
      <div className="flex justify-center flex-wrap gap-3 mb-16">
        {["all", "Milan", "New York", "Tokyo"].map((city) => (
          <button
            key={city}
            onClick={() => setCityFilter(city)}
            className={`px-6 py-3 rounded-full text-[14px] font-semibold transition-all capitalize ${
              cityFilter === city
                ? "bg-[#10b981] text-[#003828] shadow-lg shadow-[#10b981]/20"
                : "glass-card text-[#bec9c2] hover:text-[#d9e3f6] hover:bg-white/5 border border-[#3f4944]/30"
            }`}
          >
            {city === "all" ? "All Global Ateliers" : city}
          </button>
        ))}
      </div>

      {/* Stores List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {filteredStores.map((store) => (
          <div key={store.id} className="glass-card rounded-3xl overflow-hidden space-y-6 flex flex-col justify-between">
            <div className="h-64 relative bg-[#050f1c]">
              <img src={store.image} alt={store.name} className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4 px-3 py-1 bg-[#091421]/80 backdrop-blur-md rounded-full text-[#8bd6b6] text-[12px] font-semibold border border-[#8bd6b6]/30">
                {store.city}
              </div>
            </div>

            <div className="p-8 pt-0 space-y-4 flex-1">
              <h3 className="text-[26px] font-semibold text-[#d9e3f6]">{store.name}</h3>
              <p className="text-[15px] text-[#bec9c2] leading-relaxed">{store.address}</p>

              <div className="space-y-2 text-[13px] text-[#bec9c2] pt-2">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#8bd6b6] text-[18px]">schedule</span>
                  <span>{store.hours}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#8bd6b6] text-[18px]">call</span>
                  <span>{store.phone}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-[#3f4944]/20 space-y-2">
                <span className="text-[12px] font-semibold text-[#8bd6b6] uppercase tracking-wider block">Atelier Services</span>
                <div className="flex flex-wrap gap-2">
                  {store.services.map((svc) => (
                    <span key={svc} className="px-2.5 py-1 glass-panel rounded text-[11px] text-[#bec9c2]">
                      {svc}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-8 pt-0">
              <Link
                href="/book-appointment"
                className="emerald-gradient-btn w-full py-4 rounded-xl text-[#003828] text-[14px] font-semibold flex items-center justify-center gap-2"
              >
                Book Appointment Here
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
