"use client";

import { useState } from "react";
import Link from "next/link";
import { Product } from "@/types";

interface ProductInfoProps {
  product: Product;
}

export default function ProductInfo({ product }: ProductInfoProps) {
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedLens, setSelectedLens] = useState(0);
  const [qty, setQty] = useState(1);
  const [hasPrescription, setHasPrescription] = useState(false);
  const [activeTab, setActiveTab] = useState("specs");
  const [wishlisted, setWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <section className="lg:col-span-5 space-y-8">
      {/* Series + Rating */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-[#8bd6b6] text-[14px] font-semibold tracking-widest uppercase">
            {product.series}
          </p>
          <div className="flex items-center gap-1.5">
            <div className="flex text-[#e9c349]">
              {[1, 2, 3, 4, 5].map((s) => (
                <span
                  key={s}
                  className="material-symbols-outlined text-[14px] icon-filled"
                  style={{ opacity: s <= Math.floor(product.rating) ? 1 : 0.3 }}
                >
                  star
                </span>
              ))}
            </div>
            <span className="text-[12px] text-[#bec9c2]">
              ({product.rating}/5) • {product.reviewCount} Reviews
            </span>
          </div>
        </div>

        <h1 className="text-[40px] font-semibold text-[#d9e3f6] leading-tight tracking-tight">
          {product.name}
          {product.subtitle && (
            <span className="text-[#bec9c2]"> – {product.subtitle}</span>
          )}
        </h1>

        <div className="flex items-baseline gap-4">
          <span className="text-[32px] font-semibold text-[#d9e3f6]">${product.price}</span>
          <span className="text-[16px] text-[#bec9c2]/60">
            Starting at ${Math.round(product.price / 12)}/mo with EMI
          </span>
        </div>

        {/* Stock warning */}
        {product.stockCount && product.stockCount <= 15 && (
          <div className="flex items-center gap-2 text-[#ffb4ab] text-[12px] font-semibold bg-[#ffb4ab]/10 border border-[#ffb4ab]/20 px-3 py-1.5 rounded-lg w-fit">
            <span className="material-symbols-outlined text-[14px]">priority_high</span>
            Limited Edition — Only {product.stockCount} frames remaining.
          </div>
        )}
      </div>

      {/* Color */}
      <div className="space-y-3">
        <p className="text-[14px] font-semibold text-[#d9e3f6]">
          Finish:{" "}
          <span className="text-[#bec9c2] font-normal">{product.colors[selectedColor].name}</span>
        </p>
        <div className="flex gap-3">
          {product.colors.map((color, i) => (
            <button
              key={i}
              onClick={() => setSelectedColor(i)}
              aria-label={color.name}
              className={`w-10 h-10 rounded-full bg-[#2b3544] p-0.5 transition-all ${
                i === selectedColor
                  ? "border-2 border-[#8bd6b6] ring-4 ring-[#8bd6b6]/10"
                  : "border-2 border-transparent hover:border-[#89938d]"
              }`}
            >
              <div
                className="w-full h-full rounded-full shadow-inner"
                style={{ backgroundColor: color.hex }}
              />
            </button>
          ))}
        </div>
      </div>

      {/* AR Try-On */}
      <Link
        href="/try-on"
        className="emerald-glow-btn w-full py-5 rounded-xl text-[#003828] flex items-center justify-center gap-3 text-[14px] font-semibold tracking-[0.05em]"
      >
        <span className="material-symbols-outlined">videocam</span>
        TRY ON WITH AR
      </Link>

      {/* Prescription + Lens */}
      <div className="glass-card p-6 space-y-6 rounded-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[#8bd6b6]">visibility</span>
            <span className="text-[22px] font-medium text-[#d9e3f6]">Add Prescription</span>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="sr-only peer"
              checked={hasPrescription}
              onChange={(e) => setHasPrescription(e.target.checked)}
            />
            <div className="w-12 h-6 bg-[#2b3544] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#8bd6b6]" />
          </label>
        </div>

        <div className="space-y-3">
          <p className="text-[12px] font-semibold text-[#bec9c2] uppercase tracking-wider">
            Select Lens Type
          </p>
          <div className="grid grid-cols-3 gap-3">
            {product.lensTypes.map((lens, i) => (
              <button
                key={lens.id}
                onClick={() => setSelectedLens(i)}
                className={`glass-card p-4 rounded-xl flex flex-col items-center gap-2 transition-all ${
                  i === selectedLens ? "border-[#8bd6b6] bg-[#8bd6b6]/5" : "hover:bg-white/5"
                }`}
              >
                <span
                  className={`material-symbols-outlined ${
                    i === selectedLens ? "text-[#8bd6b6]" : "text-[#bec9c2]"
                  }`}
                >
                  {lens.icon}
                </span>
                <span className="text-[12px] font-medium text-[#d9e3f6]">{lens.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Qty + Cart */}
      <div className="flex gap-3">
        <div className="flex items-center border border-[#3f4944] rounded-xl overflow-hidden">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="w-12 h-14 flex items-center justify-center text-[#bec9c2] hover:text-[#d9e3f6] transition-colors hover:bg-white/5"
          >
            <span className="material-symbols-outlined text-[20px]">remove</span>
          </button>
          <span className="w-12 text-center text-[18px] font-medium text-[#d9e3f6]">{qty}</span>
          <button
            onClick={() => setQty((q) => q + 1)}
            className="w-12 h-14 flex items-center justify-center text-[#bec9c2] hover:text-[#d9e3f6] transition-colors hover:bg-white/5"
          >
            <span className="material-symbols-outlined text-[20px]">add</span>
          </button>
        </div>
        <button
          onClick={handleAddToCart}
          className={`flex-1 py-4 rounded-xl text-[14px] font-semibold tracking-[0.05em] flex items-center justify-center gap-2 transition-all ${
            addedToCart
              ? "bg-[#065f46] text-[#8bd6b6] border border-[#8bd6b6]/30"
              : "bg-[#8bd6b6] text-[#003828] hover:opacity-90"
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">
            {addedToCart ? "check" : "shopping_bag"}
          </span>
          {addedToCart ? "Added to Cart!" : "ADD TO CART"}
        </button>
        <button
          onClick={() => setWishlisted((w) => !w)}
          aria-label="Add to wishlist"
          className={`w-14 h-14 rounded-xl border flex items-center justify-center transition-all ${
            wishlisted
              ? "border-[#8bd6b6] text-[#8bd6b6] bg-[#8bd6b6]/10"
              : "border-[#3f4944] text-[#bec9c2] hover:border-[#8bd6b6] hover:text-[#8bd6b6]"
          }`}
        >
          <span className={`material-symbols-outlined ${wishlisted ? "icon-filled" : ""}`}>
            favorite
          </span>
        </button>
      </div>

      {/* Shipping info */}
      <div className="flex items-start gap-4 px-2">
        <span className="material-symbols-outlined text-[#8bd6b6]">local_shipping</span>
        <div>
          <p className="text-[14px] font-semibold text-[#d9e3f6]">Free Express Shipping</p>
          <p className="text-[16px] text-[#bec9c2]/80">Arrives in 3–5 business days</p>
        </div>
      </div>

      {/* Spec tabs */}
      <div className="border-t border-[#3f4944]/20 pt-8">
        <div className="flex gap-8 mb-6 border-b border-[#3f4944]/20">
          {["specs", "reviews", "shipping"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 text-[14px] font-semibold tracking-[0.05em] capitalize transition-colors ${
                activeTab === tab
                  ? "border-b-2 border-[#8bd6b6] text-[#8bd6b6]"
                  : "text-[#bec9c2] hover:text-[#d9e3f6]"
              }`}
            >
              {tab === "specs" ? "Specifications" : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {activeTab === "specs" && (
          <div className="grid grid-cols-2 gap-y-4">
            {product.specs.map((spec) => (
              <div key={spec.label}>
                <div className="text-[12px] font-semibold text-[#bec9c2] uppercase tracking-wider">
                  {spec.label}
                </div>
                <div className="text-[16px] text-[#d9e3f6] mt-0.5">{spec.value}</div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "reviews" && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 mb-6">
              <div className="text-[56px] font-bold text-[#d9e3f6]">{product.rating}</div>
              <div>
                <div className="flex text-[#e9c349] mb-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <span key={s} className="material-symbols-outlined text-[18px] icon-filled">star</span>
                  ))}
                </div>
                <p className="text-[14px] text-[#bec9c2]">{product.reviewCount} verified reviews</p>
              </div>
            </div>
            <p className="text-[16px] text-[#bec9c2] italic">
              &ldquo;Incredible quality — the best glasses I&apos;ve ever owned.&rdquo;
            </p>
          </div>
        )}

        {activeTab === "shipping" && (
          <div className="space-y-4 text-[16px] text-[#bec9c2]">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[#8bd6b6]">local_shipping</span>
              <span>Free Express Shipping (3–5 days)</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[#8bd6b6]">assignment_return</span>
              <span>30-day hassle-free returns</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[#8bd6b6]">verified_user</span>
              <span>3-year warranty included</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
