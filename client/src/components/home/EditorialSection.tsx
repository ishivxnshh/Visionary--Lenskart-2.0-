import Link from "next/link";

export default function EditorialSection() {
  return (
    <section className="py-40 px-5 md:px-20 bg-[#faf9f5] relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-[#059669]/5 rounded-full blur-[150px]" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center max-w-[1440px] mx-auto">
        {/* Image side */}
        <div className="relative">
          <div className="absolute -top-12 -left-12 w-64 h-64 bg-[#059669]/10 rounded-full blur-[100px] animate-pulse-glow" />
          <div className="relative z-10 glass-card p-4 rounded-3xl transform hover:rotate-1 transition-transform duration-500 shadow-xl border border-slate-200">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcotkzaXDh8_Q_mAXMrVCYGdW7Ycyq1lS891Kw80PCRmTLPggrFTcWaFguUwmyterSIz6_5CeTlTHkbkQjnmil2f99LfYHvDQ-hiGc-S37JFLaQrIBSvBbz_ga8HS4wXJyXGoD8ysfSmM-UtOF5DqiKTTMx9Yhz3F3sruUaboOL3XUxQwAG567VKIBYPj23vNob8AAi1PGj-dkNcp2cJ2QI2mBuP0sriMi2AER1e52KNVcdaBDOkTk"
              alt="The art of seeing — model wearing Visionary eyewear"
              className="w-full h-auto rounded-2xl"
            />
          </div>

          {/* Floating quote card */}
          <div className="absolute -bottom-8 -right-8 glass-card p-6 rounded-2xl hidden md:block max-w-[260px] shadow-2xl border border-slate-200/80 bg-white/95">
            <p className="text-[13px] text-[#0f172a] leading-relaxed italic font-medium">
              &ldquo;Craftsmanship is the bridge between seeing and feeling.&rdquo;
            </p>
            <div className="mt-4 flex items-center gap-2">
              <div className="w-8 h-[2px] bg-[#d97706]" />
              <span className="text-[10px] uppercase tracking-widest text-[#d97706] font-bold">
                Master Artisan
              </span>
            </div>
          </div>
        </div>

        {/* Copy side */}
        <div className="space-y-8">
          <span className="text-[#b45309] text-[12px] font-bold uppercase tracking-[0.3em]">
            Our Philosophy
          </span>
          <h2 className="text-[44px] md:text-[40px] font-bold text-[#0f172a] leading-tight tracking-tight">
            The Art of Seeing
          </h2>
          <p className="text-[18px] text-[#475569] leading-relaxed font-medium">
            At Visionary, we believe that eyewear is more than a tool—it&apos;s a lens through
            which you engage with the world. Each frame is hand-finished in our atelier,
            combining 3D-mapped ergonomics with sustainable acetates and surgical-grade titanium.
          </p>
          <p className="text-[16px] text-[#64748b] leading-relaxed">
            Our journey began with a single mission: to eliminate the compromise between
            technical performance and aesthetic beauty. Today, we stand as the vanguard of
            high-definition eyewear.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 py-8 border-t border-b border-slate-200">
            {[
              { value: "15+", label: "Years Crafting" },
              { value: "47", label: "Global Awards" },
              { value: "120k", label: "Frames Made" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-[32px] font-bold text-[#059669]">{stat.value}</div>
                <div className="text-[12px] text-[#64748b] tracking-wider font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>

          <Link
            href="/brand-story"
            className="inline-flex items-center gap-4 text-[#0f172a] text-[22px] font-bold hover:text-[#059669] transition-colors group"
          >
            <span>Read the Brand Story</span>
            <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform text-[#059669]">trending_flat</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
