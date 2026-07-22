"use client";

import { useState } from "react";
import Link from "next/link";
import { STORE_LOCATIONS, StoreLocation } from "@/lib/mock-data";

const TIME_SLOTS = ["10:30 AM", "11:30 AM", "01:30 PM", "03:00 PM", "04:30 PM", "06:00 PM"];

export default function BookAppointmentPage() {
  const [selectedStore, setSelectedStore] = useState<StoreLocation>(STORE_LOCATIONS[0]);
  const [selectedDate, setSelectedDate] = useState("2024-10-25");
  const [selectedTime, setSelectedTime] = useState("11:30 AM");
  const [step, setStep] = useState<"store" | "time" | "details" | "confirmed">("store");
  const [searchQuery, setSearchQuery] = useState("");

  const [patientForm, setPatientForm] = useState({
    fullName: "Shivansh",
    email: "shivansh@example.com",
    phone: "+91 98765 43210",
    notes: "First time consultation & custom titanium fitting.",
  });

  const filteredStores = STORE_LOCATIONS.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen pt-32 pb-24 px-5 md:px-20 max-w-[1440px] mx-auto bg-[#091421]">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <span className="text-[#e9c349] text-[12px] font-semibold uppercase tracking-[0.3em]">
          Atelier & Optometry Clinic
        </span>
        <h1 className="text-[44px] md:text-[56px] font-bold text-[#d9e3f6] tracking-tight leading-tight">
          Book an Eye Test
        </h1>
        <p className="text-[18px] text-[#bec9c2] leading-relaxed">
          Schedule a 3D retina scan and custom fitting session with our optical specialists.
        </p>
      </div>

      {step === "confirmed" ? (
        <div className="max-w-xl mx-auto glass-card rounded-3xl p-12 text-center space-y-6 animate-fade-in-up">
          <div className="w-20 h-20 rounded-full bg-[#8bd6b6]/20 border border-[#8bd6b6]/40 flex items-center justify-center mx-auto">
            <span className="material-symbols-outlined text-[#8bd6b6] text-[40px] icon-filled">event_available</span>
          </div>

          <h2 className="text-[36px] font-semibold text-[#d9e3f6]">Appointment Confirmed</h2>
          <p className="text-[16px] text-[#bec9c2]">
            We look forward to welcoming you at <strong className="text-[#d9e3f6]">{selectedStore.name}</strong>.
          </p>

          <div className="glass-panel p-6 rounded-2xl text-left space-y-3">
            <div className="flex items-center gap-3 text-[14px]">
              <span className="material-symbols-outlined text-[#8bd6b6]">calendar_today</span>
              <span className="text-[#d9e3f6] font-semibold">{selectedDate} at {selectedTime}</span>
            </div>
            <div className="flex items-center gap-3 text-[14px]">
              <span className="material-symbols-outlined text-[#8bd6b6]">location_on</span>
              <span className="text-[#bec9c2]">{selectedStore.address}</span>
            </div>
            <div className="flex items-center gap-3 text-[14px]">
              <span className="material-symbols-outlined text-[#8bd6b6]">person</span>
              <span className="text-[#bec9c2]">{patientForm.fullName} ({patientForm.phone})</span>
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              onClick={() => window.print()}
              className="flex-1 py-3.5 border border-[#3f4944] rounded-xl text-[14px] font-semibold text-[#d9e3f6] hover:bg-white/5 transition-all"
            >
              Print Details
            </button>
            <Link
              href="/"
              className="flex-1 emerald-gradient-btn py-3.5 rounded-xl text-[#003828] text-[14px] font-semibold text-center"
            >
              Back to Home
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Booking Interface */}
          <div className="lg:col-span-8 space-y-8">
            {/* Step Navigation */}
            <div className="flex items-center gap-4 glass-card p-2 rounded-2xl">
              {[
                { key: "store", label: "1. Select Store", icon: "storefront" },
                { key: "time", label: "2. Date & Time", icon: "schedule" },
                { key: "details", label: "3. Patient Details", icon: "badge" },
              ].map((st) => (
                <button
                  key={st.key}
                  onClick={() => setStep(st.key as typeof step)}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-[14px] font-semibold transition-all ${
                    step === st.key
                      ? "bg-[#065f46] text-[#8bd6b6] border border-[#8bd6b6]/40"
                      : "text-[#bec9c2] hover:text-[#d9e3f6]"
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">{st.icon}</span>
                  <span className="hidden sm:inline">{st.label}</span>
                </button>
              ))}
            </div>

            {/* Step 1: Select Store */}
            {step === "store" && (
              <div className="space-y-6">
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#bec9c2]">search</span>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by city or store name (e.g., Milan, SoHo, Tokyo)..."
                    className="w-full bg-[#16202e] border border-[#3f4944] rounded-2xl pl-12 pr-4 py-4 text-[16px] text-[#d9e3f6] focus:outline-none focus:border-[#8bd6b6] transition-colors placeholder-[#bec9c2]/40"
                  />
                </div>

                <div className="space-y-4">
                  {filteredStores.map((store) => (
                    <div
                      key={store.id}
                      onClick={() => {
                        setSelectedStore(store);
                        setStep("time");
                      }}
                      className={`glass-card p-6 rounded-2xl flex flex-col md:flex-row gap-6 items-start md:items-center justify-between cursor-pointer border transition-all hover:border-[#8bd6b6] ${
                        selectedStore.id === store.id ? "border-[#8bd6b6] bg-[#8bd6b6]/5" : "border-transparent"
                      }`}
                    >
                      <div className="flex gap-6 items-center">
                        <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-[#050f1c]">
                          <img src={store.image} alt={store.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-[12px] font-semibold text-[#8bd6b6] uppercase tracking-wider">{store.city}</span>
                            {store.distance && <span className="text-[11px] px-2 py-0.5 glass-card rounded text-[#bec9c2]">{store.distance}</span>}
                          </div>
                          <h3 className="text-[22px] font-semibold text-[#d9e3f6]">{store.name}</h3>
                          <p className="text-[14px] text-[#bec9c2]">{store.address}</p>
                          <p className="text-[12px] text-[#bec9c2]/70">{store.hours}</p>
                        </div>
                      </div>

                      <button className="emerald-gradient-btn px-6 py-2.5 rounded-xl text-[#003828] text-[13px] font-semibold flex items-center gap-1.5 whitespace-nowrap">
                        Select Atelier
                        <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Select Date & Time */}
            {step === "time" && (
              <div className="glass-card rounded-3xl p-8 space-y-8">
                <div>
                  <h3 className="text-[22px] font-semibold text-[#d9e3f6] mb-4">Choose Appointment Date</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {["2024-10-24", "2024-10-25", "2024-10-26", "2024-10-27"].map((d) => (
                      <button
                        key={d}
                        onClick={() => setSelectedDate(d)}
                        className={`p-4 rounded-xl border text-center transition-all ${
                          selectedDate === d
                            ? "border-[#8bd6b6] bg-[#8bd6b6]/10 text-[#8bd6b6]"
                            : "border-[#3f4944]/30 text-[#d9e3f6] hover:border-[#8bd6b6]/50"
                        }`}
                      >
                        <p className="text-[12px] text-[#bec9c2] font-medium uppercase">
                          {new Date(d).toLocaleDateString("en-US", { weekday: "short" })}
                        </p>
                        <p className="text-[20px] font-bold mt-1">
                          {new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-[22px] font-semibold text-[#d9e3f6] mb-4">Available Time Slots</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {TIME_SLOTS.map((t) => (
                      <button
                        key={t}
                        onClick={() => setSelectedTime(t)}
                        className={`py-3.5 px-4 rounded-xl border text-center font-medium transition-all ${
                          selectedTime === t
                            ? "border-[#8bd6b6] bg-[#8bd6b6]/10 text-[#8bd6b6]"
                            : "border-[#3f4944]/30 text-[#d9e3f6] hover:border-[#8bd6b6]/50"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button onClick={() => setStep("store")} className="flex-1 py-4 border border-[#3f4944] rounded-xl text-[14px] font-semibold hover:bg-white/5 transition-all">
                    Back
                  </button>
                  <button onClick={() => setStep("details")} className="flex-[2] emerald-gradient-btn py-4 rounded-xl text-[#003828] text-[14px] font-semibold">
                    Continue to Details
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Patient Details */}
            {step === "details" && (
              <div className="glass-card rounded-3xl p-8 space-y-6">
                <h3 className="text-[22px] font-semibold text-[#d9e3f6]">Patient Information</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-[12px] font-semibold text-[#bec9c2] uppercase tracking-wider mb-2">Full Name</label>
                    <input
                      type="text"
                      value={patientForm.fullName}
                      onChange={(e) => setPatientForm({ ...patientForm, fullName: e.target.value })}
                      className="w-full bg-[#16202e] border border-[#3f4944] rounded-xl px-4 py-3.5 text-[16px] text-[#d9e3f6] focus:outline-none focus:border-[#8bd6b6]"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[12px] font-semibold text-[#bec9c2] uppercase tracking-wider mb-2">Email</label>
                      <input
                        type="email"
                        value={patientForm.email}
                        onChange={(e) => setPatientForm({ ...patientForm, email: e.target.value })}
                        className="w-full bg-[#16202e] border border-[#3f4944] rounded-xl px-4 py-3.5 text-[16px] text-[#d9e3f6] focus:outline-none focus:border-[#8bd6b6]"
                      />
                    </div>
                    <div>
                      <label className="block text-[12px] font-semibold text-[#bec9c2] uppercase tracking-wider mb-2">Phone Number</label>
                      <input
                        type="text"
                        value={patientForm.phone}
                        onChange={(e) => setPatientForm({ ...patientForm, phone: e.target.value })}
                        className="w-full bg-[#16202e] border border-[#3f4944] rounded-xl px-4 py-3.5 text-[16px] text-[#d9e3f6] focus:outline-none focus:border-[#8bd6b6]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-[#bec9c2] uppercase tracking-wider mb-2">Special Requests / Eye Care Notes</label>
                    <textarea
                      rows={3}
                      value={patientForm.notes}
                      onChange={(e) => setPatientForm({ ...patientForm, notes: e.target.value })}
                      className="w-full bg-[#16202e] border border-[#3f4944] rounded-xl p-4 text-[15px] text-[#d9e3f6] focus:outline-none focus:border-[#8bd6b6]"
                    />
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button onClick={() => setStep("time")} className="flex-1 py-4 border border-[#3f4944] rounded-xl text-[14px] font-semibold hover:bg-white/5 transition-all">
                    Back
                  </button>
                  <button onClick={() => setStep("confirmed")} className="flex-[2] emerald-gradient-btn py-4 rounded-xl text-[#003828] text-[14px] font-semibold">
                    Confirm Appointment
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar Summary */}
          <div className="lg:col-span-4">
            <div className="glass-card rounded-3xl p-8 sticky top-28 space-y-6">
              <h3 className="text-[20px] font-semibold text-[#d9e3f6]">Booking Summary</h3>

              <div className="space-y-4">
                <div>
                  <span className="text-[12px] text-[#bec9c2] font-semibold uppercase tracking-wider">Location</span>
                  <p className="text-[16px] font-semibold text-[#d9e3f6] mt-1">{selectedStore.name}</p>
                  <p className="text-[13px] text-[#bec9c2]">{selectedStore.address}</p>
                </div>

                <div className="h-px bg-[#3f4944]/30" />

                <div>
                  <span className="text-[12px] text-[#bec9c2] font-semibold uppercase tracking-wider">Date & Time</span>
                  <p className="text-[16px] font-semibold text-[#8bd6b6] mt-1">{selectedDate} at {selectedTime}</p>
                </div>

                <div className="h-px bg-[#3f4944]/30" />

                <div>
                  <span className="text-[12px] text-[#bec9c2] font-semibold uppercase tracking-wider">Included Services</span>
                  <ul className="mt-2 space-y-1.5">
                    {selectedStore.services.map((svc) => (
                      <li key={svc} className="flex items-center gap-2 text-[13px] text-[#d9e3f6]">
                        <span className="material-symbols-outlined text-[#10b981] text-[16px]">check_circle</span>
                        {svc}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
