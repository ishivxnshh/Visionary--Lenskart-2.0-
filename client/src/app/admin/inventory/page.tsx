"use client";

import { useState } from "react";
import Link from "next/link";
import { PRODUCTS } from "@/lib/mock-data";

export default function AdminInventoryPage() {
  const [search, setSearch] = useState("");
  const [stockFilter, setStockFilter] = useState("all");

  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.id.toLowerCase().includes(search.toLowerCase());
    if (stockFilter === "low") return matchesSearch && (p.stockCount ?? 20) <= 15;
    return matchesSearch;
  });

  return (
    <div className="min-h-screen pt-28 pb-20 px-5 md:px-12 max-w-[1600px] mx-auto bg-[#091421]">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4 border-b border-[#3f4944]/30 pb-6">
        <div>
          <div className="flex items-center gap-2 text-[13px] text-[#bec9c2] mb-1">
            <Link href="/admin" className="hover:text-[#8bd6b6] transition-colors">Admin Console</Link>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span className="text-[#8bd6b6] font-semibold">Inventory</span>
          </div>
          <h1 className="text-[36px] font-bold text-[#d9e3f6] tracking-tight">Inventory Management</h1>
        </div>

        <button className="emerald-gradient-btn px-6 py-3 rounded-xl text-[#003828] text-[14px] font-semibold flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px]">add</span>
          Add New Frame Model
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="glass-card p-6 rounded-2xl mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#bec9c2] text-[20px]">search</span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search SKU or frame name..."
            className="w-full bg-[#16202e] border border-[#3f4944] rounded-xl pl-12 pr-4 py-3 text-[14px] text-[#d9e3f6] focus:outline-none focus:border-[#8bd6b6]"
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <button
            onClick={() => setStockFilter("all")}
            className={`px-4 py-2.5 rounded-xl text-[13px] font-semibold transition-all ${
              stockFilter === "all" ? "bg-[#065f46] text-[#8bd6b6] border border-[#8bd6b6]/30" : "glass-card text-[#bec9c2]"
            }`}
          >
            All Stock
          </button>
          <button
            onClick={() => setStockFilter("low")}
            className={`px-4 py-2.5 rounded-xl text-[13px] font-semibold transition-all ${
              stockFilter === "low" ? "bg-[#ffb4ab]/20 text-[#ffb4ab] border border-[#ffb4ab]/30" : "glass-card text-[#bec9c2]"
            }`}
          >
            Low Stock Alerts (≤ 15)
          </button>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="glass-panel rounded-3xl overflow-hidden border border-[#3f4944]/30">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#16202e] text-[#bec9c2] text-[12px] font-semibold uppercase tracking-wider border-b border-[#3f4944]/30">
                <th className="py-4 px-6">Product & SKU</th>
                <th className="py-4 px-6">Series</th>
                <th className="py-4 px-6">Price</th>
                <th className="py-4 px-6">Stock Level</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#3f4944]/20 text-[#d9e3f6]">
              {filteredProducts.map((p) => {
                const stock = p.stockCount ?? 45;
                const isLow = stock <= 15;
                return (
                  <tr key={p.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-4 px-6 flex items-center gap-4">
                      <div className="w-14 h-14 bg-[#050f1c] rounded-xl p-2 flex-shrink-0">
                        <img src={p.images[0]} alt={p.name} className="w-full h-full object-contain" />
                      </div>
                      <div>
                        <p className="text-[16px] font-semibold">{p.name}</p>
                        <p className="text-[12px] text-[#bec9c2] font-mono">SKU: VIS-{p.id.toUpperCase()}</p>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-[14px] text-[#bec9c2]">{p.series}</td>
                    <td className="py-4 px-6 text-[16px] font-semibold text-[#8bd6b6]">${p.price}</td>
                    <td className="py-4 px-6">
                      <span className="text-[16px] font-bold">{stock} units</span>
                    </td>
                    <td className="py-4 px-6">
                      <span
                        className={`px-3 py-1 rounded-full text-[11px] font-semibold border ${
                          isLow
                            ? "bg-[#ffb4ab]/10 text-[#ffb4ab] border-[#ffb4ab]/30"
                            : "bg-[#8bd6b6]/10 text-[#8bd6b6] border-[#8bd6b6]/30"
                        }`}
                      >
                        {isLow ? "Low Stock Alert" : "Optimal Stock"}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex justify-end gap-2">
                        <button aria-label="Edit product" className="w-9 h-9 rounded-lg glass-card flex items-center justify-center text-[#bec9c2] hover:text-[#8bd6b6]">
                          <span className="material-symbols-outlined text-[18px]">edit</span>
                        </button>
                        <button aria-label="Restock" className="w-9 h-9 rounded-lg glass-card flex items-center justify-center text-[#bec9c2] hover:text-[#8bd6b6]">
                          <span className="material-symbols-outlined text-[18px]">add_box</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
