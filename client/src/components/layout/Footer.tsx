import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0f172a] text-[#f8fafc] border-t border-slate-200/10">
      {/* Main Grid */}
      <div className="max-w-[1440px] mx-auto px-5 md:px-20 py-20 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="space-y-6">
          <span className="text-[32px] font-bold text-[#fef3c7] tracking-tight">Visionary</span>
          <p className="text-[15px] text-[#94a3b8] leading-relaxed">
            Redefining high-definition luxury eyewear through precision engineering and timeless design.
          </p>
          <div className="flex gap-3">
            {[
              { icon: "camera", label: "Instagram" },
              { icon: "video_library", label: "YouTube" },
              { icon: "public", label: "Twitter" },
            ].map((social) => (
              <a
                key={social.label}
                href="#"
                aria-label={social.label}
                className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[#cbd5e1] hover:text-[#10b981] transition-all duration-300 hover:border-[#10b981]/50"
              >
                <span className="material-symbols-outlined text-[18px]">{social.icon}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Company */}
        <div className="flex flex-col gap-4">
          <span className="text-[13px] font-semibold uppercase tracking-wider text-[#10b981] mb-1">Company</span>
          {[
            { label: "Brand Story", href: "/brand-story" },
            { label: "Collections", href: "/shop" },
            { label: "Journal & Articles", href: "/journal" },
            { label: "Store Locator & Clinic", href: "/book-appointment" },
          ].map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-[15px] text-[#cbd5e1] hover:text-[#ffffff] transition-colors duration-300"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Client Care */}
        <div className="flex flex-col gap-4">
          <span className="text-[13px] font-semibold uppercase tracking-wider text-[#10b981] mb-1">Client Care</span>
          {[
            { label: "Track Shipment", href: "/track-order" },
            { label: "Eye Screening Test", href: "/eye-test" },
            { label: "Account Sign In", href: "/auth/signin" },
            { label: "Create Account", href: "/auth/signup" },
          ].map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-[15px] text-[#cbd5e1] hover:text-[#ffffff] transition-colors duration-300"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Newsletter */}
        <div className="flex flex-col gap-4">
          <span className="text-[13px] font-semibold uppercase tracking-wider text-[#10b981] mb-1">Newsletter</span>
          <p className="text-[14px] text-[#94a3b8]">
            Access exclusive early drops and visionary insights.
          </p>
          <div className="flex border-b border-slate-700 pb-2">
            <input
              type="email"
              placeholder="Email Address"
              className="bg-transparent border-none focus:ring-0 focus:outline-none w-full text-white placeholder-slate-500 text-[15px]"
            />
            <button
              aria-label="Subscribe"
              className="text-[#10b981] hover:translate-x-1 transition-transform"
            >
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800 px-5 md:px-20 py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-[#64748b]">
        <p className="text-[12px]">
          © 2024 Visionary Eyewear. All rights reserved.
        </p>
        <div className="flex gap-8">
          <a href="#" className="text-[12px] hover:text-slate-300 transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="text-[12px] hover:text-slate-300 transition-colors">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}
