"use client";

interface SortBarProps {
  total: number;
  sort: string;
  onSortChange: (val: string) => void;
}

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest Arrivals" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

export default function SortBar({ total, sort, onSortChange }: SortBarProps) {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
      <div>
        <h1 className="text-[36px] font-bold text-[#0f172a] mb-1 tracking-tight">Premium Eyewear</h1>
        <p className="text-[16px] text-slate-500 font-medium">Showing {total} results</p>
      </div>
      <div className="flex items-center gap-4 w-full sm:w-auto">
        <span className="text-[14px] text-slate-600 hidden md:block font-semibold tracking-[0.05em]">
          Sort by:
        </span>
        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          className="bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-[14px] font-semibold text-[#0f172a] focus:outline-none focus:border-[#059669] transition-colors min-w-[180px] cursor-pointer shadow-sm"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-white text-[#0f172a]">
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
