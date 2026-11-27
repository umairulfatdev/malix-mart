import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import SearchBar from "./components/SearchBar";
import { CartProvider } from "../context/CartContext";
import CartIcon from "./components/CartIcon";
import UserMenu from "./components/UserMenu";

export const metadata: Metadata = {
  title: "MALIX MART - Shop Smart. Live Better.",
  description: "Premium Products. Unbeatable Prices.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#0a0a0a] text-white flex flex-col font-sans">
        <CartProvider>
          
          {/* TOP BAR */}
          <div className="bg-black text-[#a1a1aa] text-xs py-2 border-b border-[#1f1f1f]">
            <div className="container mx-auto px-4 flex justify-between">
              <div className="flex gap-4">
                <span>🚚 Free Delivery All Over Pakistan</span>
                <span>📞 +92 325 8243147</span>
              </div>
              <div className="flex gap-4">
                <Link href="/orders" className="hover:text-[#f5c518]">Track Order</Link>
                <Link href="/about" className="hover:text-[#f5c518]">About Us</Link>
                <Link href="/contact" className="hover:text-[#f5c518]">Contact</Link>
              </div>
            </div>
          </div>

          {/* MAIN HEADER */}
          <header className="bg-[#121212] border-b border-[#1f1f1f] sticky top-0 z-50">
            <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4">
              <Link href="/" className="flex items-center gap-2">
                <img src="/logo.png" alt="MALIX MART" className="h-14 w-auto object-contain" />
              </Link>

              <div className="flex-1 max-w-3xl mx-4">
                <SearchBar />
              </div>

              <div className="flex items-center gap-6">
                <Link href="/wishlist" className="flex flex-col items-center hover:text-[#f5c518] transition">
                  <span className="text-xl relative">
                    ♡
                    <span className="absolute -top-1 -right-2 bg-[#f5c518] text-black text-[10px] font-bold px-1 rounded-full">0</span>
                  </span>
                  <span className="text-xs">Wishlist</span>
                </Link>
                <CartIcon />
                <UserMenu />
              </div>
            </div>

            {/* NAVIGATION MENU */}
            <div className="bg-[#0a0a0a] border-t border-[#1f1f1f]">
              <div className="container mx-auto px-4 py-0 flex justify-between items-center text-sm font-medium text-white">
                
                <div className="flex items-center">
                  {/* ALL CATEGORIES BUTTON */}
                  <div className="relative group">
                    <Link href="/categories" className="flex items-center gap-2 px-6 py-3 bg-[#f5c518] text-black font-bold text-sm">
                      <span>☰</span> All Categories
                      <span className="text-xs ml-2">▼</span>
                    </Link>
                  </div>

                  {/* NAVIGATION LINKS */}
                  <div className="flex items-center gap-8 px-6">
                    <Link href="/" className="hover:text-[#f5c518] flex items-center gap-2 py-3 transition">
                      <span className="text-lg">🏠</span> Home
                    </Link>
                    <Link href="/shop" className="hover:text-[#f5c518] flex items-center gap-2 py-3 transition">
                      <span className="text-lg">🏷️</span> Shop
                    </Link>
                    <Link href="/deals" className="hover:text-[#f5c518] flex items-center gap-2 py-3 transition">
                      <span className="text-lg">💎</span> Deals
                    </Link>
                    {/* Flash Sale ko Deals se Link kiya */}
                    <Link href="/deals" className="hover:text-[#f5c518] flex items-center gap-2 py-3 transition">
                      <span className="text-lg">⚡</span> Flash Sale
                    </Link>
                    {/* New Arrivals ko Trending se Link kiya */}
                    <Link href="/new" className="hover:text-[#f5c518] flex items-center gap-2 py-3 transition">
  <span className="text-lg">⭐</span> New Arrivals
</Link>
                    <Link href="/best" className="hover:text-[#f5c518] flex items-center gap-2 py-3 transition">
                      <span className="text-lg">🏆</span> Best Sellers
                    </Link>
                    <Link href="/offers" className="hover:text-[#f5c518] flex items-center gap-2 py-3 transition">
                      <span className="text-lg">🎁</span> Offers
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </header>

          <main className="flex-grow">
            {children}
          </main>

          {/* FOOTER */}
          <footer className="bg-[#121212] border-t border-[#1f1f1f] pt-12 pb-6 mt-10">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div>
                <div className="mb-4">
                  <img src="/logo.png" alt="MALIX MART" className="h-12 w-auto object-contain" />
                </div>
                <p className="text-[#a1a1aa] text-sm mb-4">Premium Products. Unbeatable Prices. Your One-Stop Online Shopping Destination!</p>
                <div className="flex gap-4">
                  <span className="text-xl cursor-pointer hover:text-[#f5c518]">f</span>
                  <span className="text-xl cursor-pointer hover:text-[#f5c518]">t</span>
                  <span className="text-xl cursor-pointer hover:text-[#f5c518]">in</span>
                </div>
              </div>
              <div>
                <h3 className="text-white font-bold mb-4">Quick Links</h3>
                <ul className="space-y-2 text-sm text-[#a1a1aa]">
                  <li><Link href="/" className="hover:text-[#f5c518]">Home</Link></li>
                  <li><Link href="/about" className="hover:text-[#f5c518]">About Us</Link></li>
                  <li><Link href="/contact" className="hover:text-[#f5c518]">Contact Us</Link></li>
                  <li><Link href="/orders" className="hover:text-[#f5c518]">Track Order</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="text-white font-bold mb-4">Customer Service</h3>
                <ul className="space-y-2 text-sm text-[#a1a1aa]">
                  <li><Link href="#" className="hover:text-[#f5c518]">Privacy Policy</Link></li>
                  <li><Link href="#" className="hover:text-[#f5c518]">Terms & Conditions</Link></li>
                  <li><Link href="#" className="hover:text-[#f5c518]">Return Policy</Link></li>
                  <li><Link href="#" className="hover:text-[#f5c518]">FAQ</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="text-white font-bold mb-4">Contact Info</h3>
                <ul className="space-y-2 text-sm text-[#a1a1aa]">
                  <li>📞 +92 300 1234567</li>
                  <li>✉️ support@malixmart.com</li>
                  <li>📍 Lahore, Pakistan</li>
                </ul>
              </div>
            </div>
            
            {/* Footer Bottom */}
            <div className="container mx-auto px-4 border-t border-[#1f1f1f] pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-[#a1a1aa] text-sm order-2 md:order-1">© 2026 MALIX MART. All rights reserved.</p>
              <div className="order-1 md:order-2">
                <img src="/logo.png" alt="MALIX MART" className="h-8 w-auto object-contain opacity-70 hover:opacity-100 transition" />
              </div>
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}