"use client";

import { useState } from "react";

interface ImageGalleryProps {
  images: string[];
  productName: string;
}

export default function ImageGallery({ images, productName }: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="lg:col-span-7 grid grid-cols-1 md:grid-cols-12 gap-6 lg:sticky lg:top-32">
      {/* Thumbnails */}
      <div className="md:col-span-2 order-2 md:order-1 flex md:flex-col gap-4 overflow-x-auto md:overflow-y-visible py-2 hide-scrollbar">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            className={`flex-shrink-0 w-20 h-20 glass-card rounded-lg p-1 overflow-hidden transition-all ${
              i === activeIndex
                ? "border-2 border-[#8bd6b6]"
                : "border border-transparent hover:border-[#89938d]"
            }`}
          >
            <img
              src={img}
              alt={`${productName} view ${i + 1}`}
              className="w-full h-full object-cover rounded-md"
            />
          </button>
        ))}
      </div>

      {/* Main image */}
      <div className="md:col-span-10 order-1 md:order-2 relative aspect-square glass-card overflow-hidden group rounded-xl zoom-container">
        <img
          src={images[activeIndex]}
          alt={productName}
          className="w-full h-full object-cover transition-transform duration-700 ease-out cursor-zoom-in"
        />

        {/* Badges */}
        <div className="absolute top-6 left-6 flex flex-col gap-2">
          <span className="px-4 py-1.5 bg-[#e9c349]/20 text-[#e9c349] text-[12px] font-semibold rounded-full border border-[#e9c349]/30 backdrop-blur-md">
            Limited Edition
          </span>
        </div>

        {/* 360 view */}
        <button className="absolute bottom-6 right-6 px-5 py-2.5 glass-card rounded-full flex items-center gap-2.5 text-[14px] font-semibold hover:bg-white/10 transition-colors z-10">
          <span className="material-symbols-outlined text-[#8bd6b6]">360</span>
          <span>360° View</span>
        </button>

        {/* Nav arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={() => setActiveIndex((i) => (i - 1 + images.length) % images.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass-card flex items-center justify-center text-[#bec9c2] hover:text-[#8bd6b6] transition-colors opacity-0 group-hover:opacity-100"
            >
              <span className="material-symbols-outlined text-[20px]">chevron_left</span>
            </button>
            <button
              onClick={() => setActiveIndex((i) => (i + 1) % images.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass-card flex items-center justify-center text-[#bec9c2] hover:text-[#8bd6b6] transition-colors opacity-0 group-hover:opacity-100"
            >
              <span className="material-symbols-outlined text-[20px]">chevron_right</span>
            </button>
          </>
        )}
      </div>
    </section>
  );
}
