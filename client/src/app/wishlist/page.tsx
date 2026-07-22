"use client";

import { useState } from "react";
import Link from "next/link";
import { MOCK_WISHLIST } from "@/lib/mock-data";
import { WishlistItem } from "@/types";

export default function WishlistPage() {
  const [items, setItems] = useState<WishlistItem[]>(MOCK_WISHLIST);

  const removeItem = (id: string) => setItems((prev) => prev.filter((i) => i.id !== id));

  return (
    <div className="min-h-screen pt-32 pb-20 px-5 md:px-20 max-w-[1440px] mx-auto">
      <div className="flex items-center justify-between mb-12">
        <div>
          <h1 className="text-[40px] font-semibold text-[#d9e3f6] tracking-tight">Wishlist</h1>
          <p className="text-[16px] text-[#bec9c2] mt-2">{items.length} saved items</p>
        </div>
        <Link href="/shop" className="text-[#8bd6b6] text-[14px] font-semibold hover:underline">
          Continue Shopping
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-32">
          <span className="material-symbols-outlined text-[80px] text-[#3f4944] mb-6 block">favorite</span>
          <h2 className="text-[32px] font-semibold text-[#d9e3f6] mb-4">Your wishlist is empty</h2>
          <p className="text-[16px] text-[#bec9c2] mb-8">Save frames you love for later.</p>
          <Link href="/shop" className="emerald-gradient-btn px-8 py-4 rounded-xl text-[#003828] text-[14px] font-semibold inline-block">
            Browse Collection
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item) => (
            <div key={item.id} className="glass-card rounded-2xl overflow-hidden group relative">
              {/* Remove button */}
              <button
                onClick={() => removeItem(item.id)}
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#091421]/80 backdrop-blur-md flex items-center justify-center text-[#bec9c2] hover:text-[#ffb4ab] transition-colors"
                aria-label="Remove from wishlist"
              >
                <span className="material-symbols-outlined text-[16px]">close</span>
              </button>

              {/* Image */}
              <Link href={`/shop/${item.product.id}`}>
                <div className="h-64 bg-[#091421] flex items-center justify-center p-8 overflow-hidden">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </Link>

              {/* Info */}
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-[12px] text-[#8bd6b6] font-semibold uppercase tracking-widest mb-1">
                      {item.product.series}
                    </p>
                    <h3 className="text-[22px] font-medium text-[#d9e3f6]">{item.product.name}</h3>
                  </div>
                  <span className="text-[22px] font-bold text-[#8bd6b6]">${item.product.price}</span>
                </div>

                <p className="text-[12px] text-[#bec9c2]">
                  Saved on {new Date(item.addedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                </p>

                <div className="flex gap-3">
                  <Link
                    href={`/shop/${item.product.id}`}
                    className="flex-1 py-3 border border-[#3f4944] rounded-xl text-[14px] font-semibold text-center hover:bg-white/5 transition-all"
                  >
                    View Details
                  </Link>
                  <Link
                    href="/cart"
                    className="flex-1 emerald-gradient-btn py-3 rounded-xl text-[#003828] text-[14px] font-semibold text-center"
                  >
                    Add to Cart
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
