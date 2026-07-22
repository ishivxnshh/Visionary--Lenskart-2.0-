"use client";

import Link from "next/link";

export default function AdminDashboardPage() {
  return (
    <div className="min-h-screen pt-28 pb-20 px-5 md:px-12 max-w-[1600px] mx-auto bg-[#091421]">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4 border-b border-[#3f4944]/30 pb-6">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <span className="px-3 py-1 bg-[#8bd6b6]/10 text-[#8bd6b6] border border-[#8bd6b6]/30 rounded-full text-[11px] font-bold uppercase tracking-wider">
              Admin Console
            </span>
            <span className="text-[13px] text-[#bec9c2]">v2.4.0 • Live</span>
          </div>
          <h1 className="text-[36px] font-bold text-[#d9e3f6] tracking-tight">System Overview</h1>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/inventory"
            className="emerald-gradient-btn px-6 py-3 rounded-xl text-[#003828] text-[14px] font-semibold flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]">inventory_2</span>
            Inventory Management
          </Link>
          <Link
            href="/crm"
            className="glass-card px-6 py-3 rounded-xl text-[#d9e3f6] text-[14px] font-semibold hover:bg-white/5 transition-all flex items-center gap-2 border border-[#3f4944]"
          >
            <span className="material-symbols-outlined text-[18px]">contacts</span>
            CRM Pipeline
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[
          { title: "Total Revenue (Q4)", value: "$284,950", change: "+18.4%", icon: "payments", positive: true },
          { title: "Frames Shipped", value: "1,248 units", change: "+12.1%", icon: "local_shipping", positive: true },
          { title: "Lab Capacity Usage", value: "87.5%", change: "Optimal", icon: "precision_manufacturing", positive: true },
          { title: "Active Prescriptions", value: "3,892", change: "+5.2%", icon: "visibility", positive: true },
        ].map((kpi) => (
          <div key={kpi.title} className="glass-card p-6 rounded-2xl space-y-3">
            <div className="flex justify-between items-start">
              <span className="text-[13px] font-medium text-[#bec9c2]">{kpi.title}</span>
              <div className="w-10 h-10 rounded-xl bg-[#8bd6b6]/10 border border-[#8bd6b6]/20 flex items-center justify-center text-[#8bd6b6]">
                <span className="material-symbols-outlined text-[20px]">{kpi.icon}</span>
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-[28px] font-bold text-[#d9e3f6]">{kpi.value}</span>
              <span className="text-[12px] font-semibold text-[#10b981] bg-[#10b981]/10 px-2 py-0.5 rounded-md">
                {kpi.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Analytics & Lab Status Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
        {/* Sales Performance Chart Mockup */}
        <div className="lg:col-span-8 glass-panel p-8 rounded-3xl space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-[20px] font-semibold text-[#d9e3f6]">Sales & Order Velocity</h2>
              <p className="text-[13px] text-[#bec9c2]">Daily frame shipments across Titanium & Acetate lines</p>
            </div>
            <select className="bg-[#16202e] border border-[#3f4944] rounded-xl px-3 py-1.5 text-[13px] text-[#d9e3f6] focus:outline-none">
              <option>Last 30 Days</option>
              <option>Last 7 Days</option>
              <option>This Quarter</option>
            </select>
          </div>

          {/* Visual SVG Chart */}
          <div className="h-64 flex items-end justify-between gap-3 pt-6 px-2">
            {[45, 60, 52, 78, 90, 85, 110, 95, 120, 105, 130, 140, 125, 150].map((val, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                <div
                  className="w-full bg-gradient-to-t from-[#065f46] to-[#10b981] rounded-t-md group-hover:brightness-125 transition-all"
                  style={{ height: `${(val / 150) * 100}%` }}
                />
                <span className="text-[10px] text-[#bec9c2]/60 hidden sm:block">D{idx + 1}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Optical Lab Queue */}
        <div className="lg:col-span-4 glass-panel p-8 rounded-3xl space-y-6">
          <h2 className="text-[20px] font-semibold text-[#d9e3f6]">Atelier Production Queue</h2>
          <div className="space-y-4">
            {[
              { id: "ORD-1102", frame: "The Zenith Matte", stage: "Laser Beveling", progress: "75%", status: "In Progress" },
              { id: "ORD-1098", frame: "Aero Titanium Silver", stage: "Anti-HEV Coating", progress: "90%", status: "Final QC" },
              { id: "ORD-1095", frame: "Emerald Wayfarer", stage: "Hand Tumbling", progress: "40%", status: "Polishing" },
              { id: "ORD-1091", frame: "The Architect Tortoise", stage: "Prescription Cut", progress: "15%", status: "Queued" },
            ].map((item) => (
              <div key={item.id} className="p-4 bg-[#16202e] rounded-xl space-y-2 border border-[#3f4944]/20">
                <div className="flex justify-between items-center text-[13px]">
                  <span className="font-semibold text-[#d9e3f6]">{item.id} • {item.frame}</span>
                  <span className="text-[11px] text-[#8bd6b6] font-medium">{item.status}</span>
                </div>
                <div className="flex justify-between text-[11px] text-[#bec9c2]">
                  <span>Stage: {item.stage}</span>
                  <span>{item.progress}</span>
                </div>
                <div className="h-1.5 bg-[#2b3544] rounded-full overflow-hidden">
                  <div className="h-full bg-[#10b981] rounded-full" style={{ width: item.progress }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
