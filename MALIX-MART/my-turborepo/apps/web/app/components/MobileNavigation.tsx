"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { label: "Home", href: "/", icon: "⌂" },
  { label: "Shop", href: "/shop", icon: "▦" },
  { label: "Categories", href: "/categories", icon: "☷" },
  { label: "Deals", href: "/deals", icon: "✦" },
  { label: "Account", href: "/profile", icon: "♙" },
];

export default function MobileNavigation() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="md:hidden">
      <div className="flex items-center justify-between border-t border-white/[.06] px-4 py-2">
        <button type="button" onClick={() => setMenuOpen((value) => !value)} aria-expanded={menuOpen} aria-label="Toggle navigation menu" className="flex items-center gap-2 rounded-lg border border-[#d5ad5b]/25 px-3 py-2 text-xs font-semibold text-[#e8c36a]">
          <span className="text-base">{menuOpen ? "×" : "☰"}</span>{menuOpen ? "Close menu" : "Browse"}
        </button>
        <div className="flex items-center gap-3 text-[11px] text-zinc-400">
          <Link href="/orders" className="hover:text-[#e8c36a]">Track order</Link>
          <Link href="/wishlist" className="hover:text-[#e8c36a]">Wishlist ♡</Link>
        </div>
      </div>
      {menuOpen && (
        <nav aria-label="Mobile navigation menu" className="grid grid-cols-2 gap-2 border-t border-white/[.06] bg-[#101010] p-3">
          {[...links, { label: "Trending", href: "/trending", icon: "↗" }, { label: "New Arrivals", href: "/new", icon: "★" }, { label: "About", href: "/about", icon: "ⓘ" }, { label: "Contact", href: "/contact", icon: "✉" }].map((item) => {
            const active = pathname === item.href;
            return <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className={`flex items-center gap-3 rounded-xl border px-3 py-3 text-sm transition ${active ? "border-[#d5ad5b]/40 bg-[#d5ad5b]/10 text-[#e8c36a]" : "border-white/[.06] text-zinc-300 hover:border-[#d5ad5b]/30 hover:text-[#e8c36a]"}`}><span className="text-lg">{item.icon}</span>{item.label}</Link>;
          })}
        </nav>
      )}
      <nav aria-label="Quick mobile navigation" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-[#d5ad5b]/20 bg-[#0b0b0b]/95 px-1 pb-[env(safe-area-inset-bottom)] pt-2 backdrop-blur-xl">
        {links.map((item) => {
          const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          return <Link key={item.href} href={item.href} className={`flex flex-col items-center gap-1 py-1 text-[10px] ${active ? "text-[#e8c36a]" : "text-zinc-500"}`}><span className="text-lg leading-5">{item.icon}</span><span>{item.label}</span></Link>;
        })}
      </nav>
    </div>
  );
}
