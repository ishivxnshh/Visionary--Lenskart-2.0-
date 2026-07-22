"use client";

import Link from "next/link";
import { useEffect } from "react";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: { href: string; label: string }[];
  currentPath: string;
}

export default function MobileMenu({ isOpen, onClose, links, currentPath }: MobileMenuProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[60] bg-[#091421]/90 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={`fixed right-0 top-0 h-full w-80 z-[70] glass-panel transform transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full p-8">
          {/* Header */}
          <div className="flex justify-between items-center mb-12">
            <span className="text-[24px] font-bold text-[#d9e3f6]">Visionary</span>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-[#bec9c2] hover:text-[#8bd6b6] transition-colors"
              aria-label="Close menu"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>

          {/* Nav Links */}
          <nav className="flex flex-col gap-2 flex-1">
            {links.map((link) => {
              const isActive = currentPath.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  className={`flex items-center gap-4 px-4 py-4 rounded-xl transition-all duration-200 text-[18px] font-medium ${
                    isActive
                      ? "bg-[#065f46]/20 text-[#8bd6b6] border border-[#065f46]/30"
                      : "text-[#bec9c2] hover:text-[#d9e3f6] hover:bg-white/5"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <div className="h-px bg-[#3f4944]/40 my-4" />

            <Link href="/account" onClick={onClose} className="flex items-center gap-4 px-4 py-4 rounded-xl text-[#bec9c2] hover:text-[#d9e3f6] hover:bg-white/5 transition-all duration-200 text-[18px] font-medium">
              <span className="material-symbols-outlined text-[20px]">account_circle</span>
              Account
            </Link>
            <Link href="/wishlist" onClick={onClose} className="flex items-center gap-4 px-4 py-4 rounded-xl text-[#bec9c2] hover:text-[#d9e3f6] hover:bg-white/5 transition-all duration-200 text-[18px] font-medium">
              <span className="material-symbols-outlined text-[20px]">favorite</span>
              Wishlist
            </Link>
            <Link href="/orders" onClick={onClose} className="flex items-center gap-4 px-4 py-4 rounded-xl text-[#bec9c2] hover:text-[#d9e3f6] hover:bg-white/5 transition-all duration-200 text-[18px] font-medium">
              <span className="material-symbols-outlined text-[20px]">receipt_long</span>
              Orders
            </Link>
          </nav>

          {/* Bottom CTA */}
          <div className="mt-auto">
            <Link
              href="/cart"
              onClick={onClose}
              className="emerald-gradient-btn w-full py-4 rounded-xl text-[#003828] text-[14px] font-semibold tracking-[0.05em] flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[20px]">shopping_bag</span>
              View Cart (2)
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
