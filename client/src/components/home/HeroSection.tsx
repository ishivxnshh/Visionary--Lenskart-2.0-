"use client";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative h-screen w-full flex items-center pt-20 overflow-hidden bg-[#faf9f5]">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAYqijSK5QESz5Sp3dTykVJCAfCnOm9fE612-etDeVPnPnQoTZaAeD1FbIT98rF0IPB_-_F2qqBdtWjNwJCKBODHDZ6ZHG2jUb5VVPZJ7Bs9KnT8nd0iwQ2rhsQb6dKSIB_K2gqpKaedlK0baOjXQms4i_B468KXj-08_CJfg6bO8zqME-pCwnUyCtX2rvRyFiAV__SYL4shvwueJfUEFdvQNxVMaobBSImAOPBLGlOETXZlO5Kp0tx')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#faf9f5] via-[#faf9f5]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#faf9f5]/90 via-transparent to-transparent" />
      </div>

      {/* Ambient blobs */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-[#059669]/10 rounded-full blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-[#d97706]/10 rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: "1.5s" }} />

      {/* Content */}
      <div className="relative z-10 px-5 md:px-20 max-w-4xl">
        <div className="animate-fade-in-up">
          <span className="text-[#b45309] text-[12px] font-bold uppercase tracking-[0.3em] mb-6 block">
            New Collection 2024
          </span>
          <h1 className="text-[44px] md:text-[72px] font-bold text-[#0f172a] mb-6 leading-[1.1] tracking-tight">
            Visionary:<br />
            <span className="text-[#059669]">Precision</span> in Every Frame
          </h1>
          <p className="text-[18px] text-[#475569] mb-10 max-w-xl leading-relaxed font-medium">
            Experience the pinnacle of eyewear engineering. Where high-tech
            performance meets the heritage of premium craftsmanship.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/shop"
              className="emerald-gradient-btn px-10 py-4 rounded-xl text-white text-[14px] font-semibold tracking-[0.05em] flex items-center justify-center gap-2 shadow-lg shadow-[#059669]/20"
            >
              Explore Collection
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>
            <Link
              href="/try-on"
              className="glass-card px-10 py-4 rounded-xl text-[#0f172a] text-[14px] font-semibold tracking-[0.05em] flex items-center justify-center gap-2 hover:bg-white/90 transition-all border border-slate-300"
            >
              <span className="material-symbols-outlined text-[18px] text-[#059669]">view_in_ar</span>
              Virtual Try-On
            </Link>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div className="absolute bottom-8 left-0 right-0 z-10 px-5 md:px-20">
        <div className="flex gap-12 overflow-x-auto hide-scrollbar">
          {[
            { value: "50K+", label: "Happy Customers" },
            { value: "100%", label: "UV Protection" },
            { value: "3yr", label: "Warranty" },
            { value: "AR", label: "Try-On Tech" },
          ].map((stat) => (
            <div key={stat.label} className="flex-shrink-0 text-center">
              <div className="text-[24px] font-bold text-[#059669]">{stat.value}</div>
              <div className="text-[12px] text-[#64748b] tracking-wider uppercase font-semibold">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
