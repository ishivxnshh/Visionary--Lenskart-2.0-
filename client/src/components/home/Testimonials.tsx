import { TESTIMONIALS } from "@/lib/mock-data";

export default function Testimonials() {
  return (
    <section className="py-32 px-5 md:px-20 bg-white border-t border-slate-200/80">
      <div className="text-center mb-20 max-w-[1440px] mx-auto">
        <h2 className="text-[40px] font-bold text-[#0f172a] tracking-tight mb-4">
          Voices of Visionaries
        </h2>
        <p className="text-[16px] text-[#475569] max-w-2xl mx-auto font-medium">
          Hear from the global community of creators and professionals who trust their eyes to our frames.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-[1440px] mx-auto">
        {TESTIMONIALS.map((t) => (
          <div
            key={t.id}
            className={`glass-card p-10 rounded-3xl flex flex-col justify-between border border-slate-200/80 shadow-md ${
              t.featured ? "border-[#059669]/40 bg-[#059669]/5 shadow-xl" : ""
            }`}
          >
            <div>
              <span className="material-symbols-outlined text-[#059669] text-[40px] mb-6 block icon-filled">
                format_quote
              </span>
              <p className="text-[17px] text-[#0f172a] italic mb-8 leading-relaxed font-medium">
                &ldquo;{t.quote}&rdquo;
              </p>
            </div>
            <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-slate-300 flex-shrink-0">
                <img
                  src={t.avatar}
                  alt={t.author}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-[15px] font-bold text-[#0f172a]">{t.author}</p>
                <p className="text-[12px] text-slate-500 font-medium">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Trust Badges */}
      <div className="mt-20 max-w-[1440px] mx-auto flex flex-wrap justify-center gap-12 opacity-60">
        {["VOGUE", "WALLPAPER*", "MONOCLE", "DEZEEN", "SURFACE"].map((brand) => (
          <span key={brand} className="text-[#0f172a] text-[14px] font-bold tracking-[0.2em]">
            {brand}
          </span>
        ))}
      </div>
    </section>
  );
}
