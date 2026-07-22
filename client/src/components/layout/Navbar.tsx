"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import MobileMenu from "./MobileMenu";

const NAV_LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/try-on", label: "Try-On" },
  { href: "/eye-test", label: "Eye Test" },
  { href: "/book-appointment", label: "Book Clinic" },
  { href: "/journal", label: "Journal" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartCount] = useState(2);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 flex justify-between items-center px-5 md:px-20 transition-all duration-300 ${
          scrolled ? "h-16 glass-nav shadow-md" : "h-20 bg-transparent"
        }`}
      >
        {/* Logo + Nav */}
        <div className="flex items-center gap-12">
          <Link
            href="/"
            className="text-[32px] font-bold text-[#0f172a] tracking-tight hover:text-[#059669] transition-colors duration-300"
          >
            Visionary
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[14px] font-semibold tracking-[0.05em] transition-colors duration-300 pb-1 ${
                    isActive
                      ? "text-[#059669] border-b-2 border-[#059669]"
                      : "text-[#475569] hover:text-[#059669]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-5">
          <Link
            href="/shop"
            className="hidden md:flex text-[#475569] hover:text-[#059669] transition-colors duration-300"
            aria-label="Search"
          >
            <span className="material-symbols-outlined text-[22px]">search</span>
          </Link>

          <Link
            href="/cart"
            className="relative text-[#475569] hover:text-[#059669] transition-colors duration-300"
            aria-label={`Shopping cart (${cartCount} items)`}
          >
            <span className="material-symbols-outlined text-[22px]">shopping_bag</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 w-5 h-5 bg-[#059669] text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow">
                {cartCount}
              </span>
            )}
          </Link>

          <Link
            href="/account"
            className="hidden md:flex text-[#475569] hover:text-[#059669] transition-colors duration-300"
            aria-label="Account"
          >
            <span className="material-symbols-outlined text-[22px]">account_circle</span>
          </Link>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden text-[#475569] hover:text-[#059669] transition-colors"
            aria-label="Open menu"
          >
            <span className="material-symbols-outlined text-[24px]">menu</span>
          </button>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={NAV_LINKS}
        currentPath={pathname}
      />
    </>
  );
}
