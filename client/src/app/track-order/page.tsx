"use client";

import { useState } from "react";
import Link from "next/link";
import { MOCK_ORDERS } from "@/lib/mock-data";

const TRACKING_STEPS = [
  { id: "placed", label: "Order Placed", date: "Oct 22, 10:14 AM", completed: true },
  { id: "production", label: "Lens Milling & Coating", date: "Oct 23, 02:30 PM", completed: true },
  { id: "qc", label: "Quality Control", date: "Oct 24, 09:00 AM", completed: true },
  { id: "shipped", label: "Handed to Carrier", date: "Oct 24, 04:15 PM", completed: true, current: true },
  { id: "delivery", label: "Out for Delivery", date: "Estimated Oct 26", completed: false },
];

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState("ORD-2024-1102");
  const [email, setEmail] = useState("shivansh@example.com");
  const [searchedOrder, setSearchedOrder] = useState(MOCK_ORDERS[2]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const found = MOCK_ORDERS.find((o) => o.id.toLowerCase() === orderId.toLowerCase()) || MOCK_ORDERS[0];
    setSearchedOrder(found);
  };

  return (
    <div className="min-h-screen pt-32 pb-24 px-5 md:px-20 max-w-[1440px] mx-auto bg-[#091421]">
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <span className="text-[#e9c349] text-[12px] font-semibold uppercase tracking-[0.3em]">
          Real-Time Tracking
        </span>
        <h1 className="text-[44px] md:text-[56px] font-bold text-[#d9e3f6] tracking-tight leading-tight">
          Track Your Shipment
        </h1>
        <p className="text-[18px] text-[#bec9c2] leading-relaxed">
          Monitor your Visionary frames from precision lab crafting to your doorstep.
        </p>
      </div>

      {/* Search Bar Form */}
      <div className="max-w-2xl mx-auto glass-card p-6 rounded-3xl mb-16">
        <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-12 gap-4">
          <div className="sm:col-span-5">
            <input
              type="text"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder="Order Number (e.g., ORD-2024-1102)"
              required
              className="w-full bg-[#16202e] border border-[#3f4944] rounded-xl px-4 py-3.5 text-[15px] text-[#d9e3f6] focus:outline-none focus:border-[#8bd6b6]"
            />
          </div>
          <div className="sm:col-span-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              required
              className="w-full bg-[#16202e] border border-[#3f4944] rounded-xl px-4 py-3.5 text-[15px] text-[#d9e3f6] focus:outline-none focus:border-[#8bd6b6]"
            />
          </div>
          <div className="sm:col-span-3">
            <button
              type="submit"
              className="emerald-gradient-btn w-full h-full py-3.5 rounded-xl text-[#003828] text-[14px] font-semibold flex items-center justify-center gap-1.5"
            >
              Track Order
            </button>
          </div>
        </form>
      </div>

      {/* Tracking Details */}
      {searchedOrder && (
        <div className="max-w-4xl mx-auto glass-card rounded-3xl p-8 md:p-12 space-y-12 animate-fade-in-up">
          {/* Header status info */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-8 border-b border-[#3f4944]/30">
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-[28px] font-semibold text-[#d9e3f6]">{searchedOrder.id}</h2>
                <span className="px-3 py-1 bg-[#8bd6b6]/10 text-[#8bd6b6] border border-[#8bd6b6]/30 text-[12px] font-semibold rounded-full uppercase">
                  {searchedOrder.status}
                </span>
              </div>
              <p className="text-[14px] text-[#bec9c2] mt-1">
                Estimated Delivery: <strong className="text-[#d9e3f6]">October 26, 2024</strong>
              </p>
            </div>

            {searchedOrder.trackingNumber && (
              <div className="text-left sm:text-right">
                <p className="text-[12px] text-[#bec9c2] font-semibold uppercase tracking-wider">Courier Reference</p>
                <p className="text-[16px] font-mono text-[#8bd6b6] font-bold">{searchedOrder.trackingNumber}</p>
              </div>
            )}
          </div>

          {/* Timeline Visualizer */}
          <div className="space-y-6">
            <h3 className="text-[20px] font-semibold text-[#d9e3f6]">Shipment Progress</h3>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
              {TRACKING_STEPS.map((st, i) => (
                <div key={st.id} className="glass-panel p-5 rounded-2xl relative space-y-2 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-[13px] font-bold ${
                        st.completed
                          ? "bg-[#8bd6b6] text-[#003828]"
                          : "border border-[#3f4944] text-[#bec9c2]"
                      }`}
                    >
                      {st.completed ? (
                        <span className="material-symbols-outlined text-[16px] icon-filled">check</span>
                      ) : (
                        i + 1
                      )}
                    </div>
                    {st.current && (
                      <span className="w-2.5 h-2.5 rounded-full bg-[#10b981] animate-ping" />
                    )}
                  </div>

                  <div>
                    <p className={`text-[14px] font-semibold ${st.completed || st.current ? "text-[#d9e3f6]" : "text-[#bec9c2]"}`}>
                      {st.label}
                    </p>
                    <p className="text-[11px] text-[#bec9c2]/70 mt-1">{st.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Items in shipment */}
          <div className="pt-8 border-t border-[#3f4944]/30 space-y-6">
            <h3 className="text-[20px] font-semibold text-[#d9e3f6]">Items in Package</h3>
            <div className="space-y-4">
              {searchedOrder.items.map((item) => (
                <div key={item.id} className="glass-panel p-4 rounded-2xl flex items-center gap-4">
                  <div className="w-16 h-16 bg-[#050f1c] rounded-xl overflow-hidden flex-shrink-0">
                    <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-contain p-2" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[16px] font-semibold text-[#d9e3f6]">{item.product.name}</p>
                    <p className="text-[13px] text-[#bec9c2]">{item.selectedColor.name} • {item.selectedLens.name}</p>
                  </div>
                  <span className="text-[16px] font-semibold text-[#8bd6b6]">${item.product.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
