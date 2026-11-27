"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function NewArrivalsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [activeFilter, setActiveFilter] = useState("Latest First");

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans py-6">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* TOP BANNER */}
        <div className="bg-gradient-to-r from-[#121212] via-[#1a1a1a] to-[#121212] border border-[#f5c518]/30 rounded-2xl p-8 md:p-12 mb-6 relative overflow-hidden flex flex-col md:flex-row items-center justify-between min-h-[220px]">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-3xl bg-[#f5c518]/10 blur-[100px] rounded-full pointer-events-none"></div>
          
          <div className="z-10 max-w-2xl text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-4 mb-2">
              <span className="text-5xl md:text-6xl text-[#f5c518]">⭐</span>
              <h1 className="text-4xl md:text-6xl font-extrabold text-white">
                New <span className="text-[#f5c518]">Arrivals</span>
              </h1>
            </div>
            <p className="text-[#a1a1aa] text-lg md:text-xl font-medium mt-2">Latest Products</p>
          </div>

          <div className="z-10 relative w-full md:w-1/3 h-40 mt-8 md:mt-0 flex justify-center items-end gap-4">
            {/* Design mein jo 3 products hain unko represent kar rahe hain */}
            <img src="/electronics.png" alt="New" className="h-32 object-contain drop-shadow-[0_0_20px_rgba(245,197,24,0.4)]" />
            <img src="/music.png" alt="New" className="h-40 object-contain drop-shadow-[0_0_20px_rgba(245,197,24,0.4)] z-10 -ml-6" />
          </div>
        </div>

        {/* MAIN CONTENT AREA */}
        <div className="flex flex-col lg:flex-row gap-6">
          
          {/* LEFT SIDEBAR */}
          <div className="w-full lg:w-64 flex-shrink-0 space-y-6">
            
            {/* Categories Box */}
            <div className="bg-[#121212] border border-[#f5c518] rounded-xl overflow-hidden shadow-[0_0_15px_rgba(245,197,24,0.1)]">
              <div className="bg-transparent text-white font-bold px-4 py-3 border-b border-[#1f1f1f] flex items-center gap-2">
                <span className="text-xl text-[#f5c518]">⭐</span> Categories
              </div>
              <ul className="py-2">
                <li>
                  <Link href="/shop" className="flex items-center justify-between px-4 py-2.5 text-sm bg-[#f5c518] text-black font-bold">
                    <span className="flex items-center gap-3">
                      <span className="text-lg">⊞</span> All Products
                    </span>
                  </Link>
                </li>
                {["AirPods (12)", "Smart Watches (10)", "PlayStation (6)", "Samsung (8)", "Headphones (7)", "Accessories (9)"].map((cat) => (
                  <li key={cat}>
                    <Link href={`/category/${cat.split(" ")[0]}`} className="flex items-center justify-between px-4 py-2.5 text-sm text-white hover:text-[#f5c518] hover:bg-[#1f1f1f] transition">
                      <span className="flex items-center gap-3">
                        <span className="text-lg text-[#f5c518]">📦</span> {cat}
                      </span>
                      <span className="text-[#f5c518] text-lg">›</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* New Arrivals Banner */}
            <div className="bg-[#121212] border border-[#f5c518]/50 rounded-xl p-4 relative overflow-hidden h-48 flex flex-col justify-center">
              <div className="absolute top-2 left-2 bg-[#f5c518] text-black font-extrabold text-xs px-2 py-1 transform -rotate-12 z-10">NEW</div>
              <h2 className="text-2xl font-extrabold text-white mb-1 z-10">New<br/><span className="text-[#f5c518]">Arrivals</span></h2>
              <p className="text-[#a1a1aa] text-xs mb-4 z-10">Be the First to Own!</p>
              <Link href="/shop" className="inline-block bg-[#f5c518] text-black font-bold py-2 px-6 rounded-full w-max text-sm z-10 hover:bg-[#d4a911] transition">
                →
              </Link>
              <img src="/gift.png" alt="Gift" className="absolute -bottom-2 -right-2 w-24 opacity-80 z-0" onError={(e) => e.currentTarget.style.display = 'none'} />
            </div>
          </div>

          {/* RIGHT MAIN CONTENT */}
          <div className="flex-1">
            
            {/* Filter Tabs & Sorting */}
            <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 mb-6 bg-[#121212] p-2 rounded-xl border border-[#1f1f1f]">
              {/* Filter Tabs */}
              <div className="flex flex-wrap gap-2">
                {["Latest First", "Popular", "Price: Low to High", "Price: High to Low"].map((filter) => (
                  <button 
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                      activeFilter === filter 
                        ? 'bg-[#f5c518] text-black' 
                        : 'bg-[#0a0a0a] text-[#a1a1aa] hover:text-white'
                    }`}
                  >
                    {filter === "Latest First" && <span className="mr-1">⇅</span>}
                    {filter}
                  </button>
                ))}
              </div>

              {/* View Toggles */}
              <div className="flex gap-2 px-2">
                <button className="bg-[#f5c518] text-black p-2 rounded"><span className="text-lg leading-none">⊞</span></button>
                <button className="text-[#a1a1aa] hover:text-white p-2 rounded border border-[#1f1f1f]"><span className="text-lg leading-none">☷</span></button>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {products.length === 0 ? (
                 <div className="col-span-full text-center py-10 bg-[#121212] rounded-xl border border-[#1f1f1f]">
                   <p className="text-[#a1a1aa]">No products found. Add products from <Link href="/admin/add-product" className="text-[#f5c518] underline">Admin Panel</Link>.</p>
                 </div>
              ) : (
                products.map((product) => (
                  <div key={product.id} className="bg-[#121212] rounded-xl border border-[#1f1f1f] overflow-hidden hover:border-[#f5c518] transition group relative flex flex-col">
                    
                    {/* NEW Badge */}
                    <span className="absolute top-3 left-3 bg-[#f5c518] text-black text-[10px] font-extrabold px-2 py-1 rounded z-10 uppercase tracking-wider">
                      NEW
                    </span>
                    <button className="absolute top-3 right-3 text-white hover:text-[#f5c518] z-10 text-xl">♡</button>

                    <div className="h-48 bg-[#1f1f1f] relative flex items-center justify-center overflow-hidden">
                      {product.imageUrl ? (
                        <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                      ) : (
                        <span className="text-sm text-[#a1a1aa]">No Image</span>
                      )}
                    </div>
                    
                    <div className="p-4 flex flex-col flex-grow">
                      <h3 className="text-sm font-semibold text-white mb-1 truncate">{product.name}</h3>
                      <div className="flex text-[#f5c518] text-xs mb-3">★★★★★ <span className="text-[#a1a1aa] ml-1">({Math.floor(Math.random() * 15) + 5}k)</span></div>
                      
                      <div className="mt-auto">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-lg font-bold text-white">Rs. {product.price}</span>
                          {product.originalPrice && (
                            <span className="text-xs text-[#a1a1aa] line-through">Rs. {product.originalPrice}</span>
                          )}
                        </div>
                        <button className="w-full bg-[#f5c518] text-black font-bold py-2 rounded-lg hover:bg-[#d4a911] transition flex items-center justify-center gap-2 text-sm">
                          🛒 Add to Cart
                        </button>
                        <div className="flex items-center justify-center gap-1 mt-3 text-xs text-[#a1a1aa]">
                          <span className="text-[#f5c518]">🔥</span> {Math.floor(Math.random() * 10) + 1}.{Math.floor(Math.random() * 9) + 1}k Sold
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}