"use client";
import Link from "next/link";

export default function CategoriesPage() {
  const categories = [
    { name: "Electronics", img: "/electronics.png" },
    { name: "Fashion & Clothing", img: "/fashion.png" },
    { name: "Home & Living", img: "/home-kitchen.png" },
    { name: "Beauty & Health", img: "/beauty.png" },
    { name: "Sports & Fitness", img: "/sports.png" },
    { name: "Toys & Games", img: "/toys.png" },
    { name: "Books & Stationery", img: "/books.png" },
    { name: "Accessories", img: "/accessories.png" },
    { name: "More Categories", img: "/more.png" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans py-6">
      <div className="container mx-auto px-4 flex flex-col lg:flex-row gap-6">
        
        {/* LEFT SIDEBAR */}
        <div className="w-full lg:w-64 flex-shrink-0 space-y-6">
          {/* Categories Box */}
          <div className="bg-[#121212] border border-[#f5c518] rounded-xl overflow-hidden shadow-[0_0_15px_rgba(245,197,24,0.1)]">
            <div className="bg-transparent text-white font-bold px-4 py-3 border-b border-[#1f1f1f] flex items-center justify-between">
              <span className="text-xl">Categories</span>
            </div>
            <ul className="py-2">
              {["Electronics", "Fashion & Clothing", "Home & Living", "Beauty & Health", "Sports & Fitness", "Toys & Games", "Books & Stationery", "Accessories"].map((cat) => (
                <li key={cat}>
                  <Link href={`/category/${cat}`} className="flex items-center justify-between px-4 py-2.5 text-sm text-white hover:text-[#f5c518] hover:bg-[#1f1f1f] transition">
                    <span className="flex items-center gap-3">
                      <span className="text-lg text-[#f5c518]">📦</span> {cat}
                    </span>
                    <span className="text-[#f5c518] text-lg">›</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/shop" className="flex items-center justify-between px-4 py-2.5 text-sm text-white hover:text-[#f5c518] hover:bg-[#1f1f1f] transition">
                  <span className="flex items-center gap-3">
                    <span className="text-lg text-[#f5c518]">➕</span> More Categories
                  </span>
                  <span className="text-[#f5c518] text-lg">›</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Shop Smart Banner */}
          <div className="bg-[#121212] border border-[#f5c518]/50 rounded-xl p-4 relative overflow-hidden h-48 flex flex-col justify-center">
            <h2 className="text-2xl font-extrabold text-white mb-1 z-10">Shop Smart<br/><span className="text-[#f5c518]">Live Better</span></h2>
            <Link href="/shop" className="inline-block bg-[#f5c518] text-black font-bold py-2 px-4 rounded-full mt-2 w-max text-sm z-10 hover:bg-[#d4a911] transition">
              Shop Now →
            </Link>
            <img src="/logo.png" alt="Bag" className="absolute -bottom-2 -right-2 w-24 opacity-60 z-0" />
          </div>
        </div>

        {/* RIGHT MAIN CONTENT */}
        <div className="flex-1">
          
          {/* Main Banner */}
          <div className="bg-gradient-to-r from-[#121212] to-[#1a1a1a] border border-[#f5c518]/30 rounded-xl p-8 mb-6 relative overflow-hidden flex flex-col items-center text-center">
            <div className="absolute top-0 right-0 w-64 h-full bg-[#f5c518]/10 blur-[80px] pointer-events-none"></div>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-2 z-10">
              All <span className="text-[#f5c518]">Shopping Categories</span>
            </h1>
            <p className="text-[#a1a1aa] z-10">Find Everything You Need in One Place</p>
            {/* Agar aapke paas banner image hai to yahan <img> laga sakte hain */}
          </div>

          {/* Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <Link href={`/category/${cat.name}`} key={cat.name} className="bg-[#121212] border border-[#1f1f1f] hover:border-[#f5c518] rounded-xl overflow-hidden transition group flex flex-col items-center p-4 relative">
                <div className="w-full h-40 flex items-center justify-center overflow-hidden mb-4 relative z-10">
                  <div className="absolute inset-0 bg-[#f5c518]/10 blur-[40px] rounded-full group-hover:bg-[#f5c518]/20 transition"></div>
                  {/* Yahan category ki image aayegi. Agar nahi hai to icon dikhega */}
                  <img src={cat.img} alt={cat.name} className="w-32 h-32 object-contain group-hover:scale-110 transition duration-500 z-10 drop-shadow-lg" onError={(e) => { e.currentTarget.src = "/logo.png"; }} />
                </div>
                <div className="text-center w-full z-10 border-t border-[#1f1f1f] pt-4">
                  <h3 className="text-white font-bold mb-3 text-lg">{cat.name}</h3>
                  <span className="inline-block bg-[#f5c518] text-black font-bold py-1.5 px-6 rounded-full text-sm hover:bg-[#d4a911] transition">
                    Shop Now →
                  </span>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </div>

      {/* BOTTOM FEATURES BAR (Design ke Mutabiq) */}
      <div className="container mx-auto px-4 mt-8">
        <div className="bg-[#121212] border border-[#1f1f1f] rounded-xl p-4 flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl text-[#f5c518]">🛡️</span>
            <span className="text-white text-sm font-bold">100% Secure Shopping</span>
          </div>
          <div className="hidden md:block w-px h-8 bg-[#1f1f1f]"></div>
          <div className="flex items-center gap-3">
            <span className="text-3xl text-[#f5c518]">🚚</span>
            <span className="text-white text-sm font-bold">Free Delivery All Over Pakistan</span>
          </div>
          <div className="hidden md:block w-px h-8 bg-[#1f1f1f]"></div>
          <div className="flex items-center gap-3">
            <span className="text-3xl text-[#f5c518]">🔄</span>
            <span className="text-white text-sm font-bold">Easy Returns Within 7 Days</span>
          </div>
          <div className="hidden md:block w-px h-8 bg-[#1f1f1f]"></div>
          <div className="flex items-center gap-3">
            <span className="text-3xl text-[#f5c518]">🎧</span>
            <span className="text-white text-sm font-bold">24/7 Support</span>
          </div>
        </div>
      </div>

    </div>
  );
}