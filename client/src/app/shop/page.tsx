"use client";

import { useState } from "react";
import { PRODUCTS } from "@/lib/mock-data";
import ProductCard from "@/components/ui/ProductCard";
import FilterSidebar from "@/components/shop/FilterSidebar";
import SortBar from "@/components/shop/SortBar";
import Link from "next/link";

export default function ShopPage() {
  const [sort, setSort] = useState("featured");

  const sortedProducts = [...PRODUCTS].sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    if (sort === "rating") return b.rating - a.rating;
    return 0;
  });

  return (
    <div className="min-h-screen pt-32 pb-20 px-5 md:px-20 max-w-[1440px] mx-auto">
      {/* Breadcrumb */}
      <nav className="mb-8">
        <ol className="flex items-center gap-2 text-[12px] text-[#bec9c2]">
          <li><Link href="/" className="hover:text-[#8bd6b6] transition-colors">Home</Link></li>
          <li className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span className="text-[#8bd6b6] font-bold">Eyewear</span>
          </li>
        </ol>
      </nav>

      <div className="flex flex-col lg:flex-row gap-8">
        <FilterSidebar />

        <section className="flex-grow">
          <SortBar total={sortedProducts.length} sort={sort} onSortChange={setSort} />

          {/* Product grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-16 flex justify-center items-center gap-4">
            <button className="w-12 h-12 rounded-full border border-[#3f4944]/30 flex items-center justify-center text-[#bec9c2] hover:border-[#8bd6b6] hover:text-[#8bd6b6] transition-all">
              <span className="material-symbols-outlined text-[20px]">chevron_left</span>
            </button>
            <div className="flex gap-2">
              {[1, 2, 3].map((page) => (
                <button
                  key={page}
                  className={`w-12 h-12 rounded-full text-[14px] font-semibold flex items-center justify-center transition-all ${
                    page === 1
                      ? "bg-[#10b981] text-[#003828] shadow-lg"
                      : "border border-[#3f4944]/30 text-[#bec9c2] hover:border-[#8bd6b6] hover:text-[#8bd6b6]"
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
            <button className="w-12 h-12 rounded-full border border-[#3f4944]/30 flex items-center justify-center text-[#bec9c2] hover:border-[#8bd6b6] hover:text-[#8bd6b6] transition-all">
              <span className="material-symbols-outlined text-[20px]">chevron_right</span>
            </button>
          </div>

          {/* Recently Viewed */}
          <section className="mt-32 pt-20 border-t border-[#3f4944]/20">
            <h2 className="text-[32px] font-semibold text-[#d9e3f6] mb-12">Recently Viewed</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {PRODUCTS.slice(4, 8).map((product) => (
                <Link key={product.id} href={`/shop/${product.id}`} className="group block">
                  <div className="h-40 bg-[#212b39] rounded-lg overflow-hidden flex items-center justify-center p-4 mb-4 group-hover:bg-[#2b3544] transition-colors">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                  <h4 className="text-[14px] font-semibold text-[#d9e3f6] group-hover:text-[#8bd6b6] transition-colors">
                    {product.name}
                  </h4>
                  <p className="text-[12px] text-[#bec9c2]">${product.price}</p>
                </Link>
              ))}
            </div>
          </section>
        </section>
      </div>
    </div>
  );
}
