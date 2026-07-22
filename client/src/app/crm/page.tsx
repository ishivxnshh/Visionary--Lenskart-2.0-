"use client";

import Link from "next/link";

export default function CRMDashboardPage() {
  return (
    <div className="min-h-screen pt-28 pb-20 px-5 md:px-12 max-w-[1600px] mx-auto bg-[#091421]">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4 border-b border-[#3f4944]/30 pb-6">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <span className="px-3 py-1 bg-[#e9c349]/10 text-[#e9c349] border border-[#e9c349]/30 rounded-full text-[11px] font-bold uppercase tracking-wider">
              Client Relations (CRM)
            </span>
            <span className="text-[13px] text-[#bec9c2]">Bespoke & Consultation Pipeline</span>
          </div>
          <h1 className="text-[36px] font-bold text-[#d9e3f6] tracking-tight">CRM Dashboard</h1>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/crm/leads"
            className="emerald-gradient-btn px-6 py-3 rounded-xl text-[#003828] text-[14px] font-semibold flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]">view_kanban</span>
            Lead Pipeline (Kanban)
          </Link>
          <Link
            href="/admin"
            className="glass-card px-6 py-3 rounded-xl text-[#d9e3f6] text-[14px] font-semibold hover:bg-white/5 transition-all border border-[#3f4944]"
          >
            Admin System Overview
          </Link>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[
          { title: "New Qualified Leads", value: "142", change: "+24 this week", icon: "person_add" },
          { title: "Atelier Fitting Conversion", value: "64.2%", change: "+4.1%", icon: "straighten" },
          { title: "Bespoke Consultations", value: "38 Scheduled", change: "This week", icon: "event" },
          { title: "VIP Concierge Members", value: "512 Clients", change: "98% Retained", icon: "diamond" },
        ].map((m) => (
          <div key={m.title} className="glass-card p-6 rounded-2xl space-y-3">
            <div className="flex justify-between items-start">
              <span className="text-[13px] font-medium text-[#bec9c2]">{m.title}</span>
              <div className="w-10 h-10 rounded-xl bg-[#e9c349]/10 border border-[#e9c349]/20 flex items-center justify-center text-[#e9c349]">
                <span className="material-symbols-outlined text-[20px]">{m.icon}</span>
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-[28px] font-bold text-[#d9e3f6]">{m.value}</span>
              <span className="text-[12px] font-semibold text-[#8bd6b6]">{m.change}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Client Touchpoints Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Recent Activity Stream */}
        <div className="lg:col-span-8 glass-panel p-8 rounded-3xl space-y-6">
          <h2 className="text-[20px] font-semibold text-[#d9e3f6]">Recent Client Touchpoints</h2>
          <div className="space-y-4">
            {[
              { name: "Julian Vance", action: "Booked Bespoke Fitting in Milan", time: "10 mins ago", type: "Appointment" },
              { name: "Sophia Chen", action: "Requested Titanium Customization sample", time: "42 mins ago", type: "Inquiry" },
              { name: "Marcus Thorne", action: "Completed 3D Retina Exam in SoHo", time: "2 hours ago", type: "Completed Exam" },
              { name: "Claire Dubois", action: "Upgraded to Titanium Series prescription", time: "5 hours ago", type: "Purchase" },
            ].map((act, i) => (
              <div key={i} className="glass-card p-5 rounded-2xl flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#065f46] flex items-center justify-center text-[#8bd6b6] font-bold text-[14px]">
                    {act.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-[16px] font-semibold text-[#d9e3f6]">{act.name}</p>
                    <p className="text-[13px] text-[#bec9c2]">{act.action}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="px-3 py-1 bg-[#8bd6b6]/10 text-[#8bd6b6] text-[11px] font-semibold rounded-full block mb-1">
                    {act.type}
                  </span>
                  <span className="text-[11px] text-[#bec9c2]/70">{act.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="lg:col-span-4 glass-panel p-8 rounded-3xl space-y-6">
          <h2 className="text-[20px] font-semibold text-[#d9e3f6]">Quick Concierge Actions</h2>
          <div className="space-y-3">
            <button className="w-full glass-card p-4 rounded-xl flex items-center gap-3 text-[#d9e3f6] hover:bg-white/5 transition-all text-left">
              <span className="material-symbols-outlined text-[#8bd6b6]">person_add</span>
              <span className="text-[14px] font-semibold">Register New VIP Client</span>
            </button>
            <button className="w-full glass-card p-4 rounded-xl flex items-center gap-3 text-[#d9e3f6] hover:bg-white/5 transition-all text-left">
              <span className="material-symbols-outlined text-[#8bd6b6]">calendar_add_on</span>
              <span className="text-[14px] font-semibold">Schedule Private Fitting</span>
            </button>
            <button className="w-full glass-card p-4 rounded-xl flex items-center gap-3 text-[#d9e3f6] hover:bg-white/5 transition-all text-left">
              <span className="material-symbols-outlined text-[#8bd6b6]">mail</span>
              <span className="text-[14px] font-semibold">Send Eye Exam Reminder</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
