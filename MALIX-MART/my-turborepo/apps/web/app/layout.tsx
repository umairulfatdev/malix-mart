import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import SearchBar from "./components/SearchBar";
import { CartProvider } from "../context/CartContext";
import CartIcon from "./components/CartIcon";
import UserMenu from "./components/UserMenu";
import MobileNavigation from "./components/MobileNavigation";
import AIAssistant from "./components/AIAssistant";

export const metadata: Metadata = {
  title: "MALIX MART | Shop Smart. Live Better.",
  description: "Discover premium products, exceptional value and a better way to shop at MALIX MART.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "MALIX MART",
  },
};

const footerGroups = [
  { title: "Explore", links: [{ label: "Home", href: "/" }, { label: "Shop", href: "/shop" }, { label: "Categories", href: "/categories" }, { label: "Deals & Offers", href: "/deals" }, { label: "New Arrivals", href: "/new" }] },
  { title: "Your Account", links: [{ label: "My Account", href: "/account" }, { label: "My Orders", href: "/orders" }, { label: "Shopping Cart", href: "/cart" }, { label: "Sign In", href: "/login" }] },
  { title: "Help & Support", links: [{ label: "Track Order", href: "/track-order" }, { label: "About MALIX", href: "/about" }, { label: "Contact Us", href: "/contact" }] },
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-[#090909] font-sans text-white antialiased">
        <CartProvider>
          <div className="hidden border-b border-white/[.07] bg-black sm:block">
            <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-2 text-[11px] text-zinc-400 lg:px-8">
              <p>✦ Premium finds. Exceptional value. <span className="ml-2 text-[#d5ad5b]">Shopping made better.</span></p>
              <div className="flex items-center gap-5">
                <Link href="/track-order" className="transition hover:text-[#e8c36a]">Track Order</Link>
                <Link href="/about" className="transition hover:text-[#e8c36a]">About</Link>
                <Link href="/contact" className="transition hover:text-[#e8c36a]">Support</Link>
              </div>
            </div>
          </div>

          <header className="sticky top-0 z-50 border-b border-[#d5ad5b]/20 bg-[#0b0b0b]/95 shadow-[0_8px_35px_rgba(0,0,0,.28)] backdrop-blur-xl">
            <div className="mx-auto flex max-w-[1440px] items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
              <Link href="/" aria-label="MALIX MART home" className="flex shrink-0 items-center">
                <img src="/logo.png" alt="MALIX MART" className="h-11 w-auto object-contain sm:h-14" />
              </Link>
              <div className="hidden min-w-0 flex-1 px-5 md:block">
                <SearchBar />
              </div>
              <div className="ml-auto flex shrink-0 items-center gap-4 sm:gap-6">
                {/* Language & Currency Selectors */}
                <select className="bg-[#191919] border border-white/[.1] rounded-lg p-1.5 text-xs text-white outline-none focus:border-[#e8c36a]">
                  <option>English</option>
                  <option>اردو</option>
                </select>
                <select className="bg-[#191919] border border-white/[.1] rounded-lg p-1.5 text-xs text-white outline-none focus:border-[#e8c36a]">
                  <option>PKR</option>
                  <option>USD</option>
                </select>
                <Link href="/wishlist" aria-label="Wishlist" className="hidden flex-col items-center gap-0.5 text-zinc-300 transition hover:text-[#e8c36a] sm:flex">
                  <span className="text-xl leading-5">♡</span><span className="text-[10px]">Wishlist</span>
                </Link>
                <CartIcon />
                <UserMenu />
              </div>
            </div>
            <div className="hidden border-t border-white/[.06] md:block">
              <nav className="mx-auto flex max-w-[1440px] items-center gap-1 px-6 lg:px-8" aria-label="Main navigation">
                <Link href="/categories" className="mr-3 flex items-center gap-2 rounded-b-lg bg-gradient-to-r from-[#e8c36a] to-[#c3943d] px-5 py-3 text-xs font-bold text-black transition hover:brightness-110">☰ <span>All Categories</span></Link>
                {([["Home","/"],["Shop","/shop"],["Deals","/deals"],["Trending","/trending"],["New Arrivals","/new"],["Track Order","/track-order"],["Recently Viewed","/recently-viewed"]] as const).map(([label,href]) => (
                  <Link key={href} href={href} className="rounded-lg px-3 py-3 text-xs font-medium text-zinc-300 transition hover:bg-white/[.04] hover:text-[#e8c36a]">{label}</Link>
                ))}
              </nav>
            </div>
            <div className="border-t border-white/[.06] px-4 py-2 md:hidden">
              <SearchBar />
            </div>
            <MobileNavigation />
          </header>

          <main className="min-h-[55vh] flex-1 pb-20 md:pb-0">{children}</main>

          <footer className="mt-16 border-t border-[#d5ad5b]/20 bg-[#101010]">
            <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:px-8">
              <div>
                <Link href="/" className="inline-flex"><img src="/logo.png" alt="MALIX MART" className="h-14 w-auto object-contain" /></Link>
                <p className="mt-4 max-w-xs text-sm leading-7 text-zinc-400">Discover products you'll love, enjoy exceptional value and shop with confidence at MALIX MART.</p>
                <p className="mt-5 text-[10px] font-semibold uppercase tracking-[.24em] text-[#d5ad5b]">Find your next favorite thing.</p>
              </div>
              {footerGroups.map((group) => (
                <div key={group.title}>
                  <h2 className="mb-5 text-xs font-bold uppercase tracking-[.18em] text-[#e8c36a]">{group.title}</h2>
                  <ul className="space-y-3">{group.links.map((link) => <li key={link.href+link.label}><Link href={link.href} className="text-sm text-zinc-400 transition hover:text-white">{link.label}</Link></li>)}</ul>
                </div>
              ))}
            </div>
            <div className="border-t border-white/[.07]">
              <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-5 py-5 text-center text-[11px] text-zinc-500 sm:flex-row sm:px-8 sm:text-left">
                <p>© {new Date().getFullYear()} MALIX MART. All rights reserved.</p>
                <p>Designed for a better way to shop <span className="text-[#d5ad5b]">✦</span></p>
              </div>
            </div>
          </footer>
          
          {/* AI Assistant */}
          <AIAssistant />
        </CartProvider>
      </body>
    </html>
  );
}