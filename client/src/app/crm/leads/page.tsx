"use client";

import Link from "next/link";

const COLUMNS = [
  {
    id: "inquiry",
    title: "New Inquiries",
    count: 5,
    leads: [
      { name: "Amara Patel", interest: "The Zenith Limited", location: "London", priority: "High" },
      { name: "David Kim", interest: "Aero Titanium", location: "New York", priority: "Medium" },
    ],
  },
  {
    id: "tryon",
    title: "AR Try-On Completed",
    count: 8,
    leads: [
      { name: "Lucia Rossi", interest: "Emerald Wayfarer", location: "Milan", priority: "High" },
      { name: "Oliver Smith", interest: "The Architect", location: "Paris", priority: "Low" },
    ],
  },
  {
    id: "scheduled",
    title: "Fitting Scheduled",
    count: 4,
    leads: [
      { name: "Vikram Malhotra", interest: "Observer Titanium", location: "Tokyo", priority: "High" },
    ],
  },
  {
    id: "completed",
    title: "Fitting Completed",
    count: 3,
    leads: [
      { name: "Claire Dubois", interest: "Lumen Acetate", location: "Berlin", priority: "Medium" },
    ],
  },
  {
    id: "converted",
    title: "Converted Order",
    count: 12,
    leads: [
      { name: "Julian Vance", interest: "The Zenith Matte", location: "Milan", priority: "High" },
    ],
  },
];

export default function CRMLeadsKanbanPage() {
  return (
    <div className="min-h-screen pt-28 pb-20 px-5 md:px-12 max-w-[1700px] mx-auto bg-[#091421]">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 border-b border-[#3f4944]/30 pb-6">
        <div>
          <div className="flex items-center gap-2 text-[13px] text-[#bec9c2] mb-1">
            <Link href="/crm" className="hover:text-[#8bd6b6] transition-colors">CRM Dashboard</Link>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span className="text-[#8bd6b6] font-semibold">Lead Pipeline</span>
          </div>
          <h1 className="text-[36px] font-bold text-[#d9e3f6] tracking-tight">Lead Pipeline (Kanban)</h1>
        </div>

        <button className="emerald-gradient-btn px-6 py-3 rounded-xl text-[#003828] text-[14px] font-semibold flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px]">person_add</span>
          Add New Lead
        </button>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 overflow-x-auto pb-6">
        {COLUMNS.map((col) => (
          <div key={col.id} className="glass-panel p-4 rounded-3xl space-y-4 min-w-[280px]">
            <div className="flex justify-between items-center px-2">
              <h3 className="text-[15px] font-semibold text-[#d9e3f6]">{col.title}</h3>
              <span className="px-2.5 py-0.5 bg-[#8bd6b6]/10 text-[#8bd6b6] text-[12px] font-bold rounded-full">
                {col.leads.length}
              </span>
            </div>

            <div className="space-y-3">
              {col.leads.map((lead, idx) => (
                <div
                  key={idx}
                  className="glass-card p-5 rounded-2xl space-y-3 border border-[#3f4944]/30 hover:border-[#8bd6b6] transition-all cursor-grab active:cursor-grabbing"
                >
                  <div className="flex justify-between items-start">
                    <span className="text-[16px] font-semibold text-[#d9e3f6]">{lead.name}</span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        lead.priority === "High"
                          ? "bg-red-500/20 text-red-400"
                          : lead.priority === "Medium"
                          ? "bg-[#e9c349]/20 text-[#e9c349]"
                          : "bg-gray-500/20 text-gray-400"
                      }`}
                    >
                      {lead.priority}
                    </span>
                  </div>

                  <p className="text-[13px] text-[#8bd6b6] font-medium">{lead.interest}</p>

                  <div className="flex items-center justify-between text-[12px] text-[#bec9c2] pt-2 border-t border-[#3f4944]/20">
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">location_on</span>
                      {lead.location}
                    </span>
                    <span className="material-symbols-outlined text-[16px] text-[#bec9c2]/60 hover:text-[#d9e3f6]">
                      more_horiz
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
