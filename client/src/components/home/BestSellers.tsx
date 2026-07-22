"use client";

import { useRef } from "react";
import Link from "next/link";
import { PRODUCTS } from "@/lib/mock-data";
import ProductCard from "@/components/ui/ProductCard";

export default function BestSellers() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollLeft += dir === "right" ? 420 : -420;
  };

  const featured = PRODUCTS.slice(0, 6);

  return (
    <section className="py-32 bg-white border-y border-slate-200/60 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 md:px-20 mb-12 flex justify-between items-center">
        <div>
          <h2 className="text-[40px] font-bold text-[#0f172a] tracking-tight">Best Sellers</h2>
          <p className="text-[16px] text-slate-500 mt-1 font-medium">Most coveted handcrafted & titanium silhouettes</p>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="/shop"
            className="hidden md:block text-[#059669] text-[14px] font-semibold tracking-[0.05em] hover:underline mr-4"
          >
            View All
          </Link>
          <button
            onClick={() => scroll("left")}
            aria-label="Previous products"
            className="w-12 h-12 rounded-full border border-slate-300 bg-white flex items-center justify-center hover:bg-[#059669]/10 hover:border-[#059669] transition-all text-slate-600 hover:text-[#059669] shadow-sm"
          >
            <span className="material-symbols-outlined text-[20px]">chevron_left</span>
          </button>
          <button
            onClick={() => scroll("right")}
            aria-label="Next products"
            className="w-12 h-12 rounded-full border border-slate-300 bg-white flex items-center justify-center hover:bg-[#059669]/10 hover:border-[#059669] transition-all text-slate-600 hover:text-[#059669] shadow-sm"
          >
            <span className="material-symbols-outlined text-[20px]">chevron_right</span>
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="max-w-[1440px] mx-auto flex gap-6 px-5 md:px-20 overflow-x-auto hide-scrollbar scroll-smooth pb-4"
      >
        {featured.map((product) => (
          <div key={product.id} className="min-w-[320px] md:min-w-[380px] flex-shrink-0">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}
