"use client";

import { useState } from "react";
import Link from "next/link";
import { INITIAL_CART } from "@/lib/mock-data";

const STEPS = ["Shipping", "Payment", "Review"];

export default function CheckoutPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "US",
    cardNumber: "",
    expiry: "",
    cvv: "",
    nameOnCard: "",
  });
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId] = useState(() => Math.floor(Math.random() * 9000) + 1000);

  const update = (field: string, value: string) =>
    setForm((f) => ({ ...f, [field]: value }));

  const subtotal = INITIAL_CART.reduce(
    (s, i) => s + i.product.price * i.quantity,
    0
  );
  const total = subtotal + 0; // free shipping

  if (orderPlaced) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex flex-col items-center justify-center px-5">
        <div className="glass-card rounded-3xl p-16 max-w-lg text-center">
          <div className="w-20 h-20 rounded-full bg-[#8bd6b6]/20 border border-[#8bd6b6]/40 flex items-center justify-center mx-auto mb-8">
            <span className="material-symbols-outlined text-[40px] text-[#8bd6b6] icon-filled">check_circle</span>
          </div>
          <h1 className="text-[40px] font-semibold text-[#d9e3f6] mb-4">Order Confirmed!</h1>
          <p className="text-[16px] text-[#bec9c2] mb-4">
            Your Visionary frames are being prepared. You&apos;ll receive a tracking email within 24 hours.
          </p>
          <p className="text-[14px] text-[#8bd6b6] font-semibold mb-8">
            Order #VIS-2024-{orderId}
          </p>
          <div className="flex gap-4">
            <Link href="/orders" className="flex-1 py-3 border border-[#3f4944] rounded-xl text-[14px] font-semibold text-center hover:bg-white/5 transition-all">
              Track Order
            </Link>
            <Link href="/shop" className="flex-1 emerald-gradient-btn py-3 rounded-xl text-[#003828] text-[14px] font-semibold text-center">
              Shop More
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-5 md:px-20 max-w-[1440px] mx-auto">
      <h1 className="text-[40px] font-semibold text-[#d9e3f6] tracking-tight mb-12">Checkout</h1>

      {/* Step indicator */}
      <div className="flex items-center mb-12 max-w-md">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center flex-1 last:flex-none">
            <button
              onClick={() => i < step && setStep(i)}
              className={`flex flex-col items-center gap-1 ${i < step ? "cursor-pointer" : "cursor-default"}`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-[14px] font-bold transition-all ${
                i < step
                  ? "bg-[#8bd6b6] text-[#003828]"
                  : i === step
                  ? "border-2 border-[#8bd6b6] text-[#8bd6b6]"
                  : "border border-[#3f4944] text-[#bec9c2]"
              }`}>
                {i < step ? (
                  <span className="material-symbols-outlined text-[18px] icon-filled">check</span>
                ) : (
                  i + 1
                )}
              </div>
              <span className={`text-[12px] font-medium ${i === step ? "text-[#8bd6b6]" : "text-[#bec9c2]"}`}>
                {s}
              </span>
            </button>
            {i < STEPS.length - 1 && (
              <div className={`flex-1 h-px mx-2 mb-5 ${i < step ? "bg-[#8bd6b6]" : "bg-[#3f4944]"}`} />
            )}
          </div>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Form */}
        <div className="flex-1">
          {step === 0 && (
            <div className="glass-card rounded-2xl p-8 space-y-6">
              <h2 className="text-[22px] font-medium text-[#d9e3f6]">Shipping Address</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { field: "firstName", label: "First Name", type: "text" },
                  { field: "lastName", label: "Last Name", type: "text" },
                ].map((f) => (
                  <div key={f.field}>
                    <label className="block text-[12px] font-semibold text-[#bec9c2] uppercase tracking-wider mb-2">{f.label}</label>
                    <input
                      type={f.type}
                      value={form[f.field as keyof typeof form]}
                      onChange={(e) => update(f.field, e.target.value)}
                      className="w-full bg-[#16202e] border border-[#3f4944] rounded-xl px-4 py-3 text-[16px] text-[#d9e3f6] focus:outline-none focus:border-[#8bd6b6] transition-colors placeholder-[#bec9c2]/40"
                    />
                  </div>
                ))}
                <div className="sm:col-span-2">
                  <label className="block text-[12px] font-semibold text-[#bec9c2] uppercase tracking-wider mb-2">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    className="w-full bg-[#16202e] border border-[#3f4944] rounded-xl px-4 py-3 text-[16px] text-[#d9e3f6] focus:outline-none focus:border-[#8bd6b6] transition-colors placeholder-[#bec9c2]/40"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[12px] font-semibold text-[#bec9c2] uppercase tracking-wider mb-2">Address</label>
                  <input
                    type="text"
                    value={form.address}
                    onChange={(e) => update("address", e.target.value)}
                    className="w-full bg-[#16202e] border border-[#3f4944] rounded-xl px-4 py-3 text-[16px] text-[#d9e3f6] focus:outline-none focus:border-[#8bd6b6] transition-colors placeholder-[#bec9c2]/40"
                    placeholder="Street address"
                  />
                </div>
                {[
                  { field: "city", label: "City", sm: false },
                  { field: "state", label: "State", sm: false },
                  { field: "zip", label: "ZIP Code", sm: false },
                ].map((f) => (
                  <div key={f.field}>
                    <label className="block text-[12px] font-semibold text-[#bec9c2] uppercase tracking-wider mb-2">{f.label}</label>
                    <input
                      type="text"
                      value={form[f.field as keyof typeof form]}
                      onChange={(e) => update(f.field, e.target.value)}
                      className="w-full bg-[#16202e] border border-[#3f4944] rounded-xl px-4 py-3 text-[16px] text-[#d9e3f6] focus:outline-none focus:border-[#8bd6b6] transition-colors"
                    />
                  </div>
                ))}
              </div>
              <button
                onClick={() => setStep(1)}
                className="emerald-gradient-btn w-full py-4 rounded-xl text-[#003828] text-[14px] font-semibold flex items-center justify-center gap-2"
              >
                Continue to Payment
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </div>
          )}

          {step === 1 && (
            <div className="glass-card rounded-2xl p-8 space-y-6">
              <h2 className="text-[22px] font-medium text-[#d9e3f6]">Payment Details</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-[12px] font-semibold text-[#bec9c2] uppercase tracking-wider mb-2">Card Number</label>
                  <input
                    type="text"
                    value={form.cardNumber}
                    onChange={(e) => update("cardNumber", e.target.value)}
                    placeholder="1234 5678 9012 3456"
                    className="w-full bg-[#16202e] border border-[#3f4944] rounded-xl px-4 py-3 text-[16px] text-[#d9e3f6] focus:outline-none focus:border-[#8bd6b6] transition-colors placeholder-[#bec9c2]/40"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[12px] font-semibold text-[#bec9c2] uppercase tracking-wider mb-2">Expiry</label>
                    <input
                      type="text"
                      value={form.expiry}
                      onChange={(e) => update("expiry", e.target.value)}
                      placeholder="MM / YY"
                      className="w-full bg-[#16202e] border border-[#3f4944] rounded-xl px-4 py-3 text-[16px] text-[#d9e3f6] focus:outline-none focus:border-[#8bd6b6] transition-colors placeholder-[#bec9c2]/40"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-[#bec9c2] uppercase tracking-wider mb-2">CVV</label>
                    <input
                      type="text"
                      value={form.cvv}
                      onChange={(e) => update("cvv", e.target.value)}
                      placeholder="123"
                      className="w-full bg-[#16202e] border border-[#3f4944] rounded-xl px-4 py-3 text-[16px] text-[#d9e3f6] focus:outline-none focus:border-[#8bd6b6] transition-colors placeholder-[#bec9c2]/40"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-[#bec9c2] uppercase tracking-wider mb-2">Name on Card</label>
                  <input
                    type="text"
                    value={form.nameOnCard}
                    onChange={(e) => update("nameOnCard", e.target.value)}
                    className="w-full bg-[#16202e] border border-[#3f4944] rounded-xl px-4 py-3 text-[16px] text-[#d9e3f6] focus:outline-none focus:border-[#8bd6b6] transition-colors placeholder-[#bec9c2]/40"
                  />
                </div>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(0)} className="flex-1 py-4 border border-[#3f4944] rounded-xl text-[14px] font-semibold hover:bg-white/5 transition-all">
                  Back
                </button>
                <button onClick={() => setStep(2)} className="flex-[2] emerald-gradient-btn py-4 rounded-xl text-[#003828] text-[14px] font-semibold flex items-center justify-center gap-2">
                  Review Order
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="glass-card rounded-2xl p-8 space-y-8">
              <h2 className="text-[22px] font-medium text-[#d9e3f6]">Review & Confirm</h2>
              <div className="space-y-4">
                {INITIAL_CART.map((item) => (
                  <div key={item.id} className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-[#16202e] rounded-lg overflow-hidden flex-shrink-0">
                      <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-contain p-2" />
                    </div>
                    <div className="flex-1">
                      <p className="text-[16px] font-medium text-[#d9e3f6]">{item.product.name}</p>
                      <p className="text-[12px] text-[#bec9c2]">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-[16px] font-semibold text-[#8bd6b6]">${item.product.price}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="flex-1 py-4 border border-[#3f4944] rounded-xl text-[14px] font-semibold hover:bg-white/5 transition-all">
                  Back
                </button>
                <button
                  onClick={() => setOrderPlaced(true)}
                  className="flex-[2] emerald-gradient-btn py-4 rounded-xl text-[#003828] text-[14px] font-semibold flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-[18px] icon-filled">lock</span>
                  Place Order · ${total}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Summary sidebar */}
        <div className="lg:w-96 flex-shrink-0">
          <div className="glass-card rounded-2xl p-8 space-y-6 sticky top-28">
            <h2 className="text-[22px] font-medium text-[#d9e3f6]">Order Summary</h2>
            {INITIAL_CART.map((item) => (
              <div key={item.id} className="flex justify-between text-[16px] text-[#bec9c2]">
                <span>{item.product.name} ×{item.quantity}</span>
                <span>${item.product.price * item.quantity}</span>
              </div>
            ))}
            <div className="h-px bg-[#3f4944]/40" />
            <div className="flex justify-between text-[16px] text-[#bec9c2]">
              <span>Shipping</span>
              <span className="text-[#8bd6b6]">Free</span>
            </div>
            <div className="flex justify-between text-[22px] font-semibold text-[#d9e3f6]">
              <span>Total</span>
              <span>${total}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
