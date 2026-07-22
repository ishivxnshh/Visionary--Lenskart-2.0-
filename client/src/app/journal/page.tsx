"use client";

import { useState } from "react";
import Link from "next/link";
import { ARTICLES } from "@/lib/mock-data";

const CATEGORIES = ["All", "Craftsmanship", "Technology", "Style Guide", "Vision Health"];

export default function JournalPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? ARTICLES
    : ARTICLES.filter((a) => a.category === activeCategory);

  const featured = ARTICLES.find((a) => a.featured) || ARTICLES[0];
  const regularArticles = filtered.filter((a) => a.id !== featured.id);

  return (
    <div className="min-h-screen pt-32 pb-24 px-5 md:px-20 max-w-[1440px] mx-auto bg-[#091421]">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <span className="text-[#e9c349] text-[12px] font-semibold uppercase tracking-[0.3em]">
          The Visionary Journal
        </span>
        <h1 className="text-[44px] md:text-[56px] font-bold text-[#d9e3f6] tracking-tight leading-tight">
          Craft, Optics & Silhouette
        </h1>
        <p className="text-[18px] text-[#bec9c2] leading-relaxed">
          Deep dives into high-definition eyewear engineering, artisan material science, and modern optics design.
        </p>
      </div>

      {/* Featured Article */}
      {featured && (
        <div className="mb-20">
          <Link href={`/journal/${featured.slug}`} className="group block">
            <div className="glass-panel rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 h-96 lg:h-[480px] relative overflow-hidden bg-[#050f1c]">
                <img
                  src={featured.coverImage}
                  alt={featured.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-[#091421]/80 backdrop-blur-md text-[#8bd6b6] text-[12px] font-semibold border border-[#8bd6b6]/30">
                  Featured Article
                </div>
              </div>

              <div className="lg:col-span-5 p-8 lg:p-12 space-y-6">
                <div className="flex items-center gap-3 text-[13px] text-[#bec9c2]">
                  <span className="text-[#8bd6b6] font-semibold">{featured.category}</span>
                  <span>•</span>
                  <span>{featured.readTime}</span>
                  <span>•</span>
                  <span>{featured.date}</span>
                </div>

                <h2 className="text-[32px] lg:text-[40px] font-semibold text-[#d9e3f6] group-hover:text-[#8bd6b6] transition-colors leading-tight">
                  {featured.title}
                </h2>

                <p className="text-[16px] text-[#bec9c2] leading-relaxed">
                  {featured.excerpt}
                </p>

                <div className="flex items-center gap-4 pt-4 border-t border-[#3f4944]/30">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-[#3f4944]">
                    <img src={featured.author.avatar} alt={featured.author.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-[#d9e3f6]">{featured.author.name}</p>
                    <p className="text-[12px] text-[#bec9c2]">{featured.author.role}</p>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </div>
      )}

      {/* Category Pills */}
      <div className="flex justify-center flex-wrap gap-3 mb-16">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-3 rounded-full text-[14px] font-semibold transition-all ${
              activeCategory === cat
                ? "bg-[#10b981] text-[#003828] shadow-lg shadow-[#10b981]/20"
                : "glass-card text-[#bec9c2] hover:text-[#d9e3f6] hover:bg-white/5 border border-[#3f4944]/30"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid of Articles */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {regularArticles.map((article) => (
          <Link key={article.id} href={`/journal/${article.slug}`} className="group block">
            <div className="glass-card rounded-2xl overflow-hidden flex flex-col h-full hover:-translate-y-2 transition-all duration-300">
              <div className="h-56 relative overflow-hidden bg-[#050f1c]">
                <img
                  src={article.coverImage}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#091421]/80 backdrop-blur-md text-[#8bd6b6] text-[11px] font-semibold border border-[#8bd6b6]/20">
                  {article.category}
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[12px] text-[#bec9c2]">
                    <span>{article.readTime}</span>
                    <span>•</span>
                    <span>{article.date}</span>
                  </div>

                  <h3 className="text-[22px] font-semibold text-[#d9e3f6] group-hover:text-[#8bd6b6] transition-colors leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-[14px] text-[#bec9c2] line-clamp-2 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-[#3f4944]/20">
                  <div className="w-8 h-8 rounded-full overflow-hidden border border-[#3f4944]">
                    <img src={article.author.avatar} alt={article.author.name} className="w-full h-full object-cover" />
                  </div>
                  <span className="text-[13px] text-[#d9e3f6] font-medium">{article.author.name}</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
