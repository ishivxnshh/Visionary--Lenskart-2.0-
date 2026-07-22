"use client";

import Link from "next/link";
import { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  className?: string;
}

const BADGE_STYLES: Record<string, string> = {
  limited: "bg-[#d97706]/10 text-[#d97706] border-[#d97706]/30",
  new: "bg-[#059669]/10 text-[#059669] border-[#059669]/30",
  sale: "bg-red-500/10 text-red-600 border-red-500/30",
  bestseller: "bg-[#d97706]/10 text-[#b45309] border-[#b45309]/30",
  titanium: "bg-slate-900 text-white border-slate-900",
};

const BADGE_LABELS: Record<string, string> = {
  limited: "Limited Edition",
  new: "New Arrival",
  sale: "Sale",
  bestseller: "Best Seller",
  titanium: "Titanium",
};

export default function ProductCard({ product, className = "" }: ProductCardProps) {
  return (
    <Link href={`/shop/${product.id}`} className={`group block ${className}`}>
      <div className="relative bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl hover:border-slate-300">
        {/* Image area */}
        <div className="relative h-72 overflow-hidden bg-[#f8fafc] flex items-center justify-center p-8 border-b border-slate-100">
          {/* Main image */}
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-contain transition-opacity duration-500 group-hover:opacity-0"
          />
          {/* Hover image */}
          {product.hoverImage && (
            <img
              src={product.hoverImage}
              alt={`${product.name} alternate view`}
              className="absolute inset-0 w-full h-full object-contain opacity-0 transition-opacity duration-500 group-hover:opacity-100 p-8"
            />
          )}

          {/* Badge */}
          {product.badge && (
            <div className="absolute top-4 left-4">
              <span className={`px-3 py-1 rounded-full text-[11px] font-bold border backdrop-blur-md ${BADGE_STYLES[product.badge]}`}>
                {BADGE_LABELS[product.badge]}
              </span>
            </div>
          )}

          {/* Hover actions */}
          <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
            <button
              onClick={(e) => { e.preventDefault(); }}
              aria-label="Add to wishlist"
              className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-slate-600 hover:text-[#059669] transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">favorite</span>
            </button>
            <button
              onClick={(e) => { e.preventDefault(); }}
              aria-label="Quick view"
              className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-slate-600 hover:text-[#059669] transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">visibility</span>
            </button>
          </div>

          {/* Try-On pill */}
          <button
            onClick={(e) => { e.preventDefault(); }}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 px-5 py-2.5 rounded-full emerald-gradient-btn text-white text-[13px] font-semibold flex items-center gap-2 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-300 whitespace-nowrap shadow-lg"
          >
            <span className="material-symbols-outlined text-[16px]">view_in_ar</span>
            Virtual Try-On
          </button>
        </div>

        {/* Info */}
        <div className="p-5 space-y-3">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[11px] text-[#059669] uppercase tracking-widest font-bold mb-1">
                {product.series}
              </p>
              <h3 className="text-[20px] font-semibold text-[#0f172a] group-hover:text-[#059669] transition-colors">{product.name}</h3>
            </div>
            <span className="text-[20px] font-bold text-[#059669]">${product.price}</span>
          </div>

          {/* Stars */}
          <div className="flex items-center gap-2">
            <div className="flex items-center text-[#d97706]">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className="material-symbols-outlined text-[14px] icon-filled"
                  style={{ opacity: star <= Math.floor(product.rating) ? 1 : 0.3 }}
                >
                  star
                </span>
              ))}
            </div>
            <span className="text-[12px] text-slate-500 font-medium">({product.reviewCount})</span>
          </div>

          {/* Color swatches */}
          <div className="flex items-center gap-2 pt-1">
            {product.colors.map((color, i) => (
              <button
                key={i}
                onClick={(e) => { e.preventDefault(); }}
                aria-label={color.name}
                className={`w-4 h-4 rounded-full border-2 transition-all ${
                  color.isActive
                    ? "border-[#059669] scale-110 ring-2 ring-[#059669]/20"
                    : "border-slate-300 hover:border-slate-400"
                }`}
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
