"use client";

import { useState } from "react";
import Link from "next/link";

const SIDEBAR_LINKS = [
  { id: "profile", label: "Profile", icon: "person" },
  { id: "orders", label: "Orders", icon: "receipt_long", href: "/orders" },
  { id: "wishlist", label: "Wishlist", icon: "favorite", href: "/wishlist" },
  { id: "prescription", label: "Prescription", icon: "visibility" },
  { id: "settings", label: "Settings", icon: "settings" },
];

export default function AccountPage() {
  const [activeSection, setActiveSection] = useState("profile");

  return (
    <div className="min-h-screen pt-32 pb-20 px-5 md:px-20 max-w-[1440px] mx-auto">
      <h1 className="text-[40px] font-semibold text-[#d9e3f6] tracking-tight mb-12">My Account</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <aside className="lg:w-72 flex-shrink-0">
          <div className="glass-card rounded-2xl overflow-hidden">
            {/* Avatar */}
            <div className="p-8 bg-gradient-to-br from-[#065f46]/30 to-transparent border-b border-white/5">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-[#065f46] flex items-center justify-center text-[24px] font-bold text-[#8bd6b6]">
                  S
                </div>
                <div>
                  <p className="text-[18px] font-semibold text-[#d9e3f6]">Shivansh</p>
                  <p className="text-[14px] text-[#bec9c2]">Premium Member</p>
                </div>
              </div>
            </div>

            <nav className="p-4 space-y-1">
              {SIDEBAR_LINKS.map((link) =>
                link.href ? (
                  <Link
                    key={link.id}
                    href={link.href}
                    className="flex items-center gap-3 px-4 py-3.5 rounded-xl text-[16px] text-[#bec9c2] hover:text-[#d9e3f6] hover:bg-white/5 transition-all"
                  >
                    <span className="material-symbols-outlined text-[20px]">{link.icon}</span>
                    {link.label}
                  </Link>
                ) : (
                  <button
                    key={link.id}
                    onClick={() => setActiveSection(link.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-[16px] transition-all text-left ${
                      activeSection === link.id
                        ? "bg-[#065f46]/30 text-[#8bd6b6] border border-[#065f46]/30"
                        : "text-[#bec9c2] hover:text-[#d9e3f6] hover:bg-white/5"
                    }`}
                  >
                    <span className={`material-symbols-outlined text-[20px] ${activeSection === link.id ? "icon-filled" : ""}`}>
                      {link.icon}
                    </span>
                    {link.label}
                  </button>
                )
              )}
            </nav>
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1">
          {activeSection === "profile" && (
            <div className="glass-card rounded-2xl p-8 space-y-6">
              <h2 className="text-[22px] font-medium text-[#d9e3f6]">Personal Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { label: "First Name", value: "Shivansh" },
                  { label: "Last Name", value: "—" },
                  { label: "Email", value: "shivansh@example.com" },
                  { label: "Phone", value: "+91 98765 43210" },
                  { label: "Date of Birth", value: "—" },
                  { label: "Country", value: "India" },
                ].map((field) => (
                  <div key={field.label}>
                    <label className="block text-[12px] font-semibold text-[#bec9c2] uppercase tracking-wider mb-2">
                      {field.label}
                    </label>
                    <input
                      type="text"
                      defaultValue={field.value}
                      className="w-full bg-[#16202e] border border-[#3f4944] rounded-xl px-4 py-3 text-[16px] text-[#d9e3f6] focus:outline-none focus:border-[#8bd6b6] transition-colors"
                    />
                  </div>
                ))}
              </div>
              <button className="emerald-gradient-btn px-8 py-3.5 rounded-xl text-[#003828] text-[14px] font-semibold">
                Save Changes
              </button>
            </div>
          )}

          {activeSection === "prescription" && (
            <div className="glass-card rounded-2xl p-8 space-y-6">
              <h2 className="text-[22px] font-medium text-[#d9e3f6]">Prescription Details</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-[14px]">
                  <thead>
                    <tr className="text-[#bec9c2] border-b border-[#3f4944]/30">
                      <th className="text-left py-3 pr-6 font-semibold uppercase tracking-wider text-[12px]">Eye</th>
                      <th className="text-left py-3 pr-6 font-semibold uppercase tracking-wider text-[12px]">Sphere (SPH)</th>
                      <th className="text-left py-3 pr-6 font-semibold uppercase tracking-wider text-[12px]">Cylinder (CYL)</th>
                      <th className="text-left py-3 font-semibold uppercase tracking-wider text-[12px]">Axis</th>
                    </tr>
                  </thead>
                  <tbody className="text-[#d9e3f6]">
                    <tr className="border-b border-[#3f4944]/20">
                      <td className="py-4 pr-6 font-medium">Right (OD)</td>
                      <td className="py-4 pr-6">-1.25</td>
                      <td className="py-4 pr-6">-0.50</td>
                      <td className="py-4">90°</td>
                    </tr>
                    <tr>
                      <td className="py-4 pr-6 font-medium">Left (OS)</td>
                      <td className="py-4 pr-6">-1.00</td>
                      <td className="py-4 pr-6">-0.25</td>
                      <td className="py-4">85°</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <button className="emerald-gradient-btn px-8 py-3.5 rounded-xl text-[#003828] text-[14px] font-semibold">
                Update Prescription
              </button>
            </div>
          )}

          {activeSection === "settings" && (
            <div className="glass-card rounded-2xl p-8 space-y-6">
              <h2 className="text-[22px] font-medium text-[#d9e3f6]">Settings</h2>
              {[
                { label: "Email Notifications", desc: "Receive order updates via email", enabled: true },
                { label: "Marketing Emails", desc: "New collections and exclusive offers", enabled: false },
                { label: "SMS Alerts", desc: "Shipping and delivery updates", enabled: true },
              ].map((setting) => (
                <div key={setting.label} className="flex items-center justify-between py-4 border-b border-[#3f4944]/20">
                  <div>
                    <p className="text-[16px] font-medium text-[#d9e3f6]">{setting.label}</p>
                    <p className="text-[14px] text-[#bec9c2]">{setting.desc}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked={setting.enabled} className="sr-only peer" />
                    <div className="w-12 h-6 bg-[#2b3544] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#8bd6b6]" />
                  </label>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
