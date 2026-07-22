"use client";

import { useState } from "react";
import Link from "next/link";
import { INITIAL_CART } from "@/lib/mock-data";
import { CartItem } from "@/types";

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>(INITIAL_CART);
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);

  const updateQty = (id: string, delta: number) => {
    setCartItems((items) =>
      items
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id: string) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = subtotal > 300 ? 0 : 25;
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal + shipping - discount;

  return (
    <div className="min-h-screen pt-32 pb-20 px-5 md:px-20 max-w-[1440px] mx-auto">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-[40px] font-semibold text-[#d9e3f6] tracking-tight">Your Cart</h1>
        <p className="text-[16px] text-[#bec9c2] mt-2">{cartItems.length} item{cartItems.length !== 1 ? "s" : ""}</p>
      </div>

      {cartItems.length === 0 ? (
        <div className="text-center py-32">
          <span className="material-symbols-outlined text-[80px] text-[#3f4944] mb-6 block">shopping_bag</span>
          <h2 className="text-[32px] font-semibold text-[#d9e3f6] mb-4">Your cart is empty</h2>
          <p className="text-[16px] text-[#bec9c2] mb-8">Add some frames to get started.</p>
          <Link href="/shop" className="emerald-gradient-btn px-8 py-4 rounded-xl text-[#003828] text-[14px] font-semibold inline-block">
            Shop Collection
          </Link>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Cart Items */}
          <div className="flex-1 space-y-6">
            {cartItems.map((item) => (
              <div key={item.id} className="glass-card rounded-2xl p-6 flex flex-col sm:flex-row gap-6">
                <Link href={`/shop/${item.product.id}`} className="flex-shrink-0">
                  <div className="w-32 h-32 bg-[#16202e] rounded-xl overflow-hidden">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-full h-full object-contain p-3"
                    />
                  </div>
                </Link>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-[12px] text-[#8bd6b6] font-semibold uppercase tracking-widest mb-1">
                        {item.product.series}
                      </p>
                      <h3 className="text-[22px] font-medium text-[#d9e3f6]">{item.product.name}</h3>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-[#bec9c2] hover:text-[#ffb4ab] transition-colors"
                      aria-label="Remove item"
                    >
                      <span className="material-symbols-outlined text-[20px]">delete</span>
                    </button>
                  </div>

                  {/* Chips */}
                  <div className="flex flex-wrap gap-2 mt-3">
                    <span className="px-3 py-1 glass-card rounded-full text-[12px] text-[#bec9c2]">
                      {item.selectedColor.name}
                    </span>
                    <span className="px-3 py-1 glass-card rounded-full text-[12px] text-[#bec9c2]">
                      {item.selectedLens.name}
                    </span>
                    {item.hasPrescription && (
                      <span className="px-3 py-1 bg-[#8bd6b6]/10 border border-[#8bd6b6]/30 rounded-full text-[12px] text-[#8bd6b6]">
                        With Prescription
                      </span>
                    )}
                  </div>

                  {/* Qty + Price */}
                  <div className="flex items-center justify-between mt-5">
                    <div className="flex items-center border border-[#3f4944] rounded-lg overflow-hidden">
                      <button
                        onClick={() => updateQty(item.id, -1)}
                        className="w-10 h-10 flex items-center justify-center text-[#bec9c2] hover:text-[#d9e3f6] hover:bg-white/5 transition-colors"
                      >
                        <span className="material-symbols-outlined text-[18px]">remove</span>
                      </button>
                      <span className="w-10 text-center text-[16px] font-medium text-[#d9e3f6]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQty(item.id, 1)}
                        className="w-10 h-10 flex items-center justify-center text-[#bec9c2] hover:text-[#d9e3f6] hover:bg-white/5 transition-colors"
                      >
                        <span className="material-symbols-outlined text-[18px]">add</span>
                      </button>
                    </div>
                    <span className="text-[22px] font-semibold text-[#8bd6b6]">
                      ${item.product.price * item.quantity}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:w-96 flex-shrink-0">
            <div className="glass-card rounded-2xl p-8 sticky top-28 space-y-6">
              <h2 className="text-[22px] font-medium text-[#d9e3f6]">Order Summary</h2>

              <div className="space-y-4">
                <div className="flex justify-between text-[16px] text-[#bec9c2]">
                  <span>Subtotal</span>
                  <span>${subtotal}</span>
                </div>
                <div className="flex justify-between text-[16px] text-[#bec9c2]">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? <span className="text-[#8bd6b6]">Free</span> : `$${shipping}`}</span>
                </div>
                {promoApplied && (
                  <div className="flex justify-between text-[16px] text-[#8bd6b6]">
                    <span>Promo (10%)</span>
                    <span>–${discount}</span>
                  </div>
                )}
                <div className="h-px bg-[#3f4944]/40" />
                <div className="flex justify-between text-[22px] font-semibold text-[#d9e3f6]">
                  <span>Total</span>
                  <span>${total}</span>
                </div>
              </div>

              {/* Promo */}
              <div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Promo code"
                    className="flex-1 bg-[#16202e] border border-[#3f4944] rounded-xl px-4 py-3 text-[14px] text-[#d9e3f6] focus:outline-none focus:border-[#8bd6b6] transition-colors placeholder-[#bec9c2]/40"
                  />
                  <button
                    onClick={() => { if (promoCode) setPromoApplied(true); }}
                    className="px-4 py-3 border border-[#8bd6b6] text-[#8bd6b6] rounded-xl text-[14px] font-semibold hover:bg-[#8bd6b6]/10 transition-all"
                  >
                    Apply
                  </button>
                </div>
                {promoApplied && (
                  <p className="text-[12px] text-[#8bd6b6] mt-2 flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">check_circle</span>
                    Promo code applied!
                  </p>
                )}
              </div>

              <Link
                href="/checkout"
                className="emerald-gradient-btn w-full py-4 rounded-xl text-[#003828] text-[14px] font-semibold text-center flex items-center justify-center gap-2"
              >
                Proceed to Checkout
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </Link>

              <div className="flex items-center justify-center gap-6">
                {["visa", "mastercard", "paypal", "gpay"].map((p) => (
                  <span key={p} className="text-[10px] text-[#bec9c2]/40 font-semibold uppercase tracking-widest">
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
