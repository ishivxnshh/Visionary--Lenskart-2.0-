import Link from "next/link";
import { CATEGORIES } from "@/lib/mock-data";

export default function CategoriesGrid() {
  return (
    <section className="py-32 px-5 md:px-20 bg-[#faf9f5]">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6 max-w-[1440px] mx-auto">
        <div>
          <h2 className="text-[40px] font-bold text-[#0f172a] tracking-tight mb-4">Curated Edits</h2>
          <p className="text-[16px] text-[#475569] max-w-lg font-medium">
            Discover our signature silhouettes designed for the discerning individual.
          </p>
        </div>
        <Link
          href="/shop"
          className="hidden md:flex items-center gap-2 text-[#059669] text-[14px] font-semibold tracking-[0.05em] group"
        >
          View All Categories
          <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">east</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-[1440px] mx-auto">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.id}
            href={`/shop?category=${cat.slug}`}
            className="group relative aspect-[4/5] rounded-3xl overflow-hidden glass-card cursor-pointer block border border-slate-200/80 shadow-md hover:shadow-2xl transition-all"
          >
            <div
              className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700"
              style={{ backgroundImage: `url('${cat.image}')` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/80 via-[#0f172a]/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8 w-full">
              <h3 className="text-[32px] font-semibold text-white mb-2">{cat.name}</h3>
              <p className="text-[14px] font-semibold tracking-[0.05em] text-emerald-200">{cat.subtitle}</p>
            </div>
            {/* Hover arrow */}
            <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 text-[#059669] shadow-lg">
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
