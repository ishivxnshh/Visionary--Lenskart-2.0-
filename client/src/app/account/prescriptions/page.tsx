"use client";

import Link from "next/link";

export default function MyPrescriptionsPage() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-5 md:px-20 max-w-[1440px] mx-auto bg-[#091421]">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12 gap-4">
        <div>
          <div className="flex items-center gap-2 text-[13px] text-[#bec9c2] mb-1">
            <Link href="/account" className="hover:text-[#8bd6b6] transition-colors">My Account</Link>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span className="text-[#8bd6b6] font-semibold">Prescriptions</span>
          </div>
          <h1 className="text-[40px] font-semibold text-[#d9e3f6] tracking-tight">My Prescriptions</h1>
        </div>

        <button className="emerald-gradient-btn px-6 py-3.5 rounded-xl text-[#003828] text-[14px] font-semibold flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px]">upload_file</span>
          Upload New RX
        </button>
      </div>

      <div className="space-y-8">
        {/* Prescription Card */}
        <div className="glass-card p-8 rounded-3xl space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-[#3f4944]/30">
            <div>
              <div className="flex items-center gap-3">
                <h3 className="text-[22px] font-semibold text-[#d9e3f6]">Standard Distance RX</h3>
                <span className="px-3 py-1 bg-[#8bd6b6]/10 text-[#8bd6b6] border border-[#8bd6b6]/30 text-[11px] font-bold rounded-full uppercase">
                  Active
                </span>
              </div>
              <p className="text-[14px] text-[#bec9c2] mt-1">Issued by Dr. Elena Rossi • Valid through Oct 2026</p>
            </div>

            <button className="glass-card px-4 py-2.5 rounded-xl text-[13px] font-semibold text-[#d9e3f6] hover:bg-white/5 transition-all flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">download</span>
              Download PDF RX
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-[14px]">
              <thead>
                <tr className="text-[#bec9c2] border-b border-[#3f4944]/30 text-[12px] uppercase tracking-wider">
                  <th className="py-3 pr-6">Eye</th>
                  <th className="py-3 pr-6">Sphere (SPH)</th>
                  <th className="py-3 pr-6">Cylinder (CYL)</th>
                  <th className="py-3 pr-6">Axis</th>
                  <th className="py-3">Pupillary Distance (PD)</th>
                </tr>
              </thead>
              <tbody className="text-[#d9e3f6] font-mono">
                <tr className="border-b border-[#3f4944]/20">
                  <td className="py-4 pr-6 font-sans font-semibold text-[#8bd6b6]">Right Eye (OD)</td>
                  <td className="py-4 pr-6">-1.25</td>
                  <td className="py-4 pr-6">-0.50</td>
                  <td className="py-4 pr-6">90°</td>
                  <td className="py-4" rowSpan={2}>
                    <span className="font-sans text-[16px] font-bold">63 mm</span> (Binocular)
                  </td>
                </tr>
                <tr>
                  <td className="py-4 pr-6 font-sans font-semibold text-[#8bd6b6]">Left Eye (OS)</td>
                  <td className="py-4 pr-6">-1.00</td>
                  <td className="py-4 pr-6">-0.25</td>
                  <td className="py-4 pr-6">85°</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
