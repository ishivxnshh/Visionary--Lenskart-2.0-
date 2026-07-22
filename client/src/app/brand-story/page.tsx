import Link from "next/link";

const TIMELINE = [
  { year: "2008", title: "The Beginning", desc: "Founded in a small atelier in Milan, Visionary started with a single goal: craft eyewear with zero compromise." },
  { year: "2012", title: "Titanium Breakthrough", desc: "We pioneered ultra-lightweight aerospace-grade titanium frames, setting a new industry standard for comfort." },
  { year: "2016", title: "Global Recognition", desc: "Red Dot Design Award. Named 'Most Innovative Eyewear Brand' by Wallpaper* magazine." },
  { year: "2020", title: "AR Try-On Launch", desc: "Launched our proprietary augmented reality try-on technology, enabling perfect remote fitting for every customer." },
  { year: "2024", title: "Visionary 2.0", desc: "Reimagining the entire digital experience — where every detail is as precise as our frames." },
];

export default function BrandStoryPage() {
  return (
    <div className="min-h-screen bg-[#091421]">
      {/* Hero */}
      <section className="relative h-[70vh] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDcotkzaXDh8_Q_mAXMrVCYGdW7Ycyq1lS891Kw80PCRmTLPggrFTcWaFguUwmyterSIz6_5CeTlTHkbkQjnmil2f99LfYHvDQ-hiGc-S37JFLaQrIBSvBbz_ga8HS4wXJyXGoD8ysfSmM-UtOF5DqiKTTMx9Yhz3F3sruUaboOL3XUxQwAG567VKIBYPj23vNob8AAi1PGj-dkNcp2cJ2QI2mBuP0sriMi2AER1e52KNVcdaBDOkTk')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#091421] via-[#091421]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#091421] via-transparent to-transparent" />

        <div className="relative z-10 px-5 md:px-20 max-w-3xl">
          <span className="text-[#fef3c7] text-[12px] font-semibold uppercase tracking-[0.3em] mb-6 block">
            Our Story
          </span>
          <h1 className="text-[44px] md:text-[72px] font-bold text-[#d9e3f6] mb-6 leading-tight tracking-tight">
            The Art of<br /><span className="text-[#8bd6b6]">Seeing</span>
          </h1>
          <p className="text-[18px] text-[#bec9c2] leading-relaxed max-w-xl">
            At Visionary, we believe that eyewear is more than a tool — it&apos;s the lens through which you
            engage with everything that matters.
          </p>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-32 px-5 md:px-20 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-8">
            <span className="text-[#fef3c7] text-[12px] font-semibold uppercase tracking-[0.3em]">Philosophy</span>
            <h2 className="text-[40px] font-semibold text-[#d9e3f6] tracking-tight leading-tight">
              Precision is not a feature. It&apos;s a philosophy.
            </h2>
            <p className="text-[18px] text-[#bec9c2] leading-relaxed">
              Each frame is hand-finished in our atelier, combining 3D-mapped ergonomics with sustainable
              acetates and surgical-grade titanium. Our journey began with a single mission: to eliminate
              the compromise between technical performance and aesthetic beauty.
            </p>
            <p className="text-[16px] text-[#bec9c2]/80 leading-relaxed">
              Today, we stand as the vanguard of high-definition eyewear — trusted by architects,
              directors, engineers, and artists who demand the same precision from their tools as
              they apply to their craft.
            </p>
          </div>

          <div className="relative">
            <div className="glass-card p-4 rounded-2xl">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYqijSK5QESz5Sp3dTykVJCAfCnOm9fE612-etDeVPnPnQoTZaAeD1FbIT98rF0IPB_-_F2qqBdtWjNwJCKBODHDZ6ZHG2jUb5VVPZJ7Bs9KnT8nd0iwQ2rhsQb6dKSIB_K2gqpKaedlK0baOjXQms4i_B468KXj-08_CJfg6bO8zqME-pCwnUyCtX2rvRyFiAV__SYL4shvwueJfUEFdvQNxVMaobBSImAOPBLGlOETXZlO5Kp0tx"
                alt="Visionary craftsmanship"
                className="w-full h-auto rounded-xl"
              />
            </div>
            {/* Pull quote */}
            <div className="absolute -bottom-6 -left-6 glass-card p-6 rounded-xl max-w-[220px] hidden md:block">
              <span className="material-symbols-outlined text-[#8bd6b6] text-[28px] mb-2 block icon-filled">format_quote</span>
              <p className="text-[12px] text-[#d9e3f6] italic leading-relaxed">
                &ldquo;Craftsmanship is the bridge between seeing and feeling.&rdquo;
              </p>
              <div className="mt-3 flex items-center gap-2">
                <div className="w-6 h-[1px] bg-[#fef3c7]" />
                <span className="text-[9px] uppercase tracking-widest text-[#fef3c7] font-bold">
                  Founder
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-32 px-5 md:px-20 bg-[#050f1c]">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-[#fef3c7] text-[12px] font-semibold uppercase tracking-[0.3em] mb-4 block">Heritage</span>
            <h2 className="text-[40px] font-semibold text-[#d9e3f6] tracking-tight">Our Journey</h2>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#8bd6b6]/50 via-[#8bd6b6]/20 to-transparent" />

            <div className="space-y-12">
              {TIMELINE.map((item, i) => (
                <div key={item.year} className="flex gap-8 relative">
                  {/* Dot */}
                  <div className="flex-shrink-0 w-12 flex items-start justify-center pt-1">
                    <div className={`w-3 h-3 rounded-full border-2 ${i === TIMELINE.length - 1 ? "bg-[#8bd6b6] border-[#8bd6b6]" : "bg-[#091421] border-[#8bd6b6]"}`} />
                  </div>
                  <div className="pb-4">
                    <span className="text-[#8bd6b6] text-[12px] font-semibold uppercase tracking-widest mb-2 block">
                      {item.year}
                    </span>
                    <h3 className="text-[22px] font-medium text-[#d9e3f6] mb-2">{item.title}</h3>
                    <p className="text-[16px] text-[#bec9c2] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-32 px-5 md:px-20 max-w-[1440px] mx-auto">
        <div className="text-center mb-20">
          <span className="text-[#fef3c7] text-[12px] font-semibold uppercase tracking-[0.3em] mb-4 block">Values</span>
          <h2 className="text-[40px] font-semibold text-[#d9e3f6] tracking-tight">What Drives Us</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: "precision_manufacturing", title: "Precision", desc: "Every hinge, lens, and temple is crafted to micron-level accuracy. Imperfection is not an option." },
            { icon: "eco", title: "Sustainability", desc: "Biodegradable acetates, recycled titanium alloys, and zero-waste packaging. Beauty with responsibility." },
            { icon: "psychology", title: "Innovation", desc: "From AR try-on to 3D ergonomic mapping, we build the future of eyewear one breakthrough at a time." },
          ].map((val) => (
            <div key={val.title} className="glass-card p-10 rounded-2xl text-center">
              <div className="w-16 h-16 rounded-2xl bg-[#065f46]/30 border border-[#8bd6b6]/20 flex items-center justify-center mx-auto mb-6">
                <span className="material-symbols-outlined text-[#8bd6b6] text-[28px]">{val.icon}</span>
              </div>
              <h3 className="text-[22px] font-medium text-[#d9e3f6] mb-3">{val.title}</h3>
              <p className="text-[16px] text-[#bec9c2] leading-relaxed">{val.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-5 md:px-20 text-center">
        <h2 className="text-[40px] font-semibold text-[#d9e3f6] mb-6 tracking-tight">
          Ready to See the World Differently?
        </h2>
        <p className="text-[18px] text-[#bec9c2] mb-10 max-w-xl mx-auto">
          Explore our collection and find the frame that defines your vision.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/shop" className="emerald-glow-btn px-10 py-4 rounded-xl text-[#003828] text-[14px] font-semibold inline-flex items-center gap-2">
            Shop the Collection
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </Link>
          <Link href="/try-on" className="glass-card px-10 py-4 rounded-xl text-[#d9e3f6] text-[14px] font-semibold inline-flex items-center gap-2 hover:bg-white/5 transition-all">
            <span className="material-symbols-outlined text-[18px]">view_in_ar</span>
            Virtual Try-On
          </Link>
        </div>
      </section>
    </div>
  );
}
