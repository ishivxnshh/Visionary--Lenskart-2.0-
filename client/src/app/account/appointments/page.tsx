"use client";

import Link from "next/link";
import { STORE_LOCATIONS } from "@/lib/mock-data";

export default function MyAppointmentsPage() {
  const appointments = [
    {
      id: "APP-2024-8841",
      store: STORE_LOCATIONS[0],
      date: "October 25, 2024",
      time: "11:30 AM",
      service: "Full Eye Exam & Bespoke Fitting",
      doctor: "Dr. Elena Rossi, OD",
      status: "Confirmed",
    },
    {
      id: "APP-2024-7102",
      store: STORE_LOCATIONS[1],
      date: "August 14, 2024",
      time: "02:00 PM",
      service: "3D Retina Scan & Lens Check",
      doctor: "Dr. Marcus Vance, OD",
      status: "Completed",
    },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 px-5 md:px-20 max-w-[1440px] mx-auto bg-[#091421]">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12 gap-4">
        <div>
          <div className="flex items-center gap-2 text-[13px] text-[#bec9c2] mb-1">
            <Link href="/account" className="hover:text-[#8bd6b6] transition-colors">My Account</Link>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span className="text-[#8bd6b6] font-semibold">Appointments</span>
          </div>
          <h1 className="text-[40px] font-semibold text-[#d9e3f6] tracking-tight">My Appointments</h1>
        </div>

        <Link
          href="/book-appointment"
          className="emerald-gradient-btn px-6 py-3.5 rounded-xl text-[#003828] text-[14px] font-semibold flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-[18px]">event</span>
          Book New Appointment
        </Link>
      </div>

      <div className="space-y-6">
        {appointments.map((app) => (
          <div key={app.id} className="glass-card p-8 rounded-3xl space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-[#3f4944]/30">
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="text-[22px] font-semibold text-[#d9e3f6]">{app.service}</h3>
                  <span
                    className={`px-3 py-1 text-[11px] font-bold rounded-full uppercase border ${
                      app.status === "Confirmed"
                        ? "bg-[#8bd6b6]/10 text-[#8bd6b6] border-[#8bd6b6]/30"
                        : "bg-gray-500/20 text-gray-400 border-gray-500/30"
                    }`}
                  >
                    {app.status}
                  </span>
                </div>
                <p className="text-[14px] text-[#bec9c2] mt-1">Ref ID: {app.id}</p>
              </div>

              <div className="text-left sm:text-right">
                <p className="text-[18px] font-bold text-[#8bd6b6]">{app.date} at {app.time}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-[14px]">
              <div>
                <span className="text-[12px] text-[#bec9c2] font-semibold uppercase tracking-wider block mb-1">Atelier Location</span>
                <p className="text-[#d9e3f6] font-semibold">{app.store.name}</p>
                <p className="text-[#bec9c2]">{app.store.address}</p>
              </div>

              <div>
                <span className="text-[12px] text-[#bec9c2] font-semibold uppercase tracking-wider block mb-1">Optometrist</span>
                <p className="text-[#d9e3f6] font-semibold">{app.doctor}</p>
              </div>

              <div className="flex items-center justify-start md:justify-end gap-3">
                {app.status === "Confirmed" && (
                  <>
                    <button className="px-4 py-2.5 border border-[#3f4944] rounded-xl text-[13px] font-semibold text-[#bec9c2] hover:text-[#d9e3f6]">
                      Reschedule
                    </button>
                    <button className="px-4 py-2.5 border border-red-500/30 text-red-400 rounded-xl text-[13px] font-semibold hover:bg-red-500/10">
                      Cancel
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
