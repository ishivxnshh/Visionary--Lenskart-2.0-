"use client";

import { useState } from "react";

interface FilterSidebarProps {
  onFilterChange?: (filters: Record<string, unknown>) => void;
}

const FRAME_SHAPES = ["Aviator", "Round", "Square", "Rectangle", "Cat-Eye", "Geometric"];
const MATERIALS = ["Titanium", "Acetate", "Metal", "Mixed"];
const LENS_TYPES = ["Clear", "Blue Light", "Tinted", "Polarized"];
const FACE_SHAPES = ["Oval", "Square", "Round", "Heart", "Diamond"];

export default function FilterSidebar({ onFilterChange: _onFilterChange }: FilterSidebarProps) {
  const [selectedShapes, setSelectedShapes] = useState<string[]>([]);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [selectedLens, setSelectedLens] = useState<string[]>([]);
  const [priceMax, setPriceMax] = useState(500);
  const [selectedFaceShape, setSelectedFaceShape] = useState<string | null>(null);
  const [aiSearch, setAiSearch] = useState("");

  const toggle = (arr: string[], val: string, setter: (v: string[]) => void) => {
    setter(arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val]);
  };

  const clearAll = () => {
    setSelectedShapes([]);
    setSelectedMaterials([]);
    setSelectedLens([]);
    setPriceMax(500);
    setSelectedFaceShape(null);
    setAiSearch("");
  };

  const hasFilters =
    selectedShapes.length > 0 ||
    selectedMaterials.length > 0 ||
    selectedLens.length > 0 ||
    priceMax < 500 ||
    selectedFaceShape !== null ||
    aiSearch !== "";

  return (
    <aside className="w-full lg:w-72 flex-shrink-0">
      <div className="glass-panel p-6 rounded-2xl sticky top-28 space-y-8 bg-white border border-slate-200/80 shadow-md">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-[22px] font-bold text-[#0f172a]">Filters</h3>
          {hasFilters && (
            <button
              onClick={clearAll}
              className="text-[12px] text-[#059669] hover:underline font-semibold"
            >
              Clear all
            </button>
          )}
        </div>

        {/* AI Search */}
        <div className="relative">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[20px]">
            auto_awesome
          </span>
          <input
            type="text"
            value={aiSearch}
            onChange={(e) => setAiSearch(e.target.value)}
            placeholder="AI Search styles..."
            className="w-full bg-[#f8fafc] border border-slate-300 rounded-xl pl-10 pr-4 py-2.5 text-[14px] text-[#0f172a] focus:outline-none focus:border-[#059669] transition-colors placeholder:text-slate-400 font-medium"
          />
        </div>

        {/* Frame Shape */}
        <div>
          <label className="text-[14px] font-bold text-[#0f172a] block mb-3">Frame Shape</label>
          <div className="space-y-2">
            {FRAME_SHAPES.map((shape) => (
              <label key={shape} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={selectedShapes.includes(shape)}
                  onChange={() => toggle(selectedShapes, shape, setSelectedShapes)}
                  className="rounded border-slate-300 text-[#059669] focus:ring-[#059669] w-4 h-4"
                />
                <span className="text-[14px] text-[#475569] group-hover:text-[#0f172a] font-medium transition-colors">
                  {shape}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Material */}
        <div>
          <label className="text-[14px] font-bold text-[#0f172a] block mb-3">Material</label>
          <div className="flex flex-wrap gap-2">
            {MATERIALS.map((mat) => (
              <button
                key={mat}
                onClick={() => toggle(selectedMaterials, mat, setSelectedMaterials)}
                className={`px-3.5 py-1.5 rounded-full border text-[12px] font-semibold transition-all ${
                  selectedMaterials.includes(mat)
                    ? "border-[#059669] text-[#059669] bg-[#059669]/10"
                    : "border-slate-300 text-[#475569] hover:border-[#059669] hover:text-[#059669]"
                }`}
              >
                {mat}
              </button>
            ))}
          </div>
        </div>

        {/* Lens Type */}
        <div>
          <label className="text-[14px] font-bold text-[#0f172a] block mb-3">Lens Type</label>
          <div className="flex flex-wrap gap-2">
            {LENS_TYPES.map((lens) => (
              <button
                key={lens}
                onClick={() => toggle(selectedLens, lens, setSelectedLens)}
                className={`px-3.5 py-1.5 rounded-full border text-[12px] font-semibold transition-all ${
                  selectedLens.includes(lens)
                    ? "border-[#059669] text-[#059669] bg-[#059669]/10"
                    : "border-slate-300 text-[#475569] hover:border-[#059669] hover:text-[#059669]"
                }`}
              >
                {lens}
              </button>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div>
          <div className="flex justify-between mb-3">
            <label className="text-[14px] font-bold text-[#0f172a]">Price Range</label>
            <span className="text-[14px] text-[#059669] font-bold">
              $0 – ${priceMax}
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={600}
            step={10}
            value={priceMax}
            onChange={(e) => setPriceMax(Number(e.target.value))}
            className="w-full"
          />
        </div>

        {/* Face Shape AI */}
        <div className="p-4 bg-[#059669]/5 border border-[#059669]/20 rounded-xl">
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-[#059669] text-[18px] icon-filled">face</span>
            <span className="text-[14px] font-bold text-[#059669]">Face Shape Match</span>
          </div>
          <p className="text-[12px] text-slate-600 leading-relaxed mb-3 font-medium">
            Select your shape for AI-tailored recommendations.
          </p>
          <div className="grid grid-cols-2 gap-2">
            {FACE_SHAPES.map((shape) => (
              <button
                key={shape}
                onClick={() => setSelectedFaceShape(shape === selectedFaceShape ? null : shape)}
                className={`text-center py-2 rounded-lg text-[12px] font-semibold transition-all ${
                  selectedFaceShape === shape
                    ? "bg-[#059669]/20 border border-[#059669]/50 text-[#059669]"
                    : "border border-slate-300 text-[#475569] hover:bg-[#059669]/10"
                }`}
              >
                {shape}
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
