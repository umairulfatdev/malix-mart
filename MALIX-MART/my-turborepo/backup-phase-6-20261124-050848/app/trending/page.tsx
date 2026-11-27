"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function TrendingPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState("All Products");

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  const filteredProducts = activeTab === "All Products" 
    ? products 
    : products.filter((p: any) => p.category === activeTab);

  const categories = ["All Products", "Electronics", "Fashion", "Home & Living", "Sports", "Beauty", "Toys"];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans py-6">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* TOP BANNER */}
        <div className="bg-gradient-to-r from-[#121212] via-[#1a1a1a] to-[#121212] border border-[#f5c518]/30 rounded-2xl p-8 md:p-12 mb-6 relative overflow-hidden flex flex-col md:flex-row items-center justify-between min-h-[220px]">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-3xl bg-[#f5c518]/10 blur-[100px] rounded-full pointer-events-none"></div>
          
          <div className="z-10 max-w-2xl text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-4 mb-2">
              <span className="text-5xl md:text-6xl text-[#f5c518]">👑</span>
              <h1 className="text-4xl md:text-6xl font-extrabold text-white">
                Trending <span className="text-[#f5c518]">Products</span>
              </h1>
            </div>
            <p className="text-[#a1a1aa] text-lg md:text-xl font-medium mt-2">Discover What's Hot Right Now!</p>
          </div>

          <div className="z-10 relative w-full md:w-1/3 h-40 mt-8 md:mt-0 flex justify-center items-end">
            <img src="/electronics.png" alt="Trending" className="h-full object-contain drop-shadow-[0_0_20px_rgba(245,197,24,0.4)]" />
          </div>
        </div>

        {/* MAIN CONTENT AREA */}
        <div className="flex flex-col lg:flex-row gap-6">
          
          {/* LEFT SIDEBAR - Top Trending List */}
          <div className="w-full lg:w-64 flex-shrink-0 space-y-6">
            <div className="bg-[#121212] border border-[#f5c518] rounded-xl overflow-hidden shadow-[0_0_15px_rgba(245,197,24,0.1)]">
              <div className="bg-transparent text-white font-bold px-4 py-3 border-b border-[#1f1f1f] flex items-center gap-2">
                <span className="text-xl text-[#f5c518]">🔥</span> Top Trending
              </div>
              <ul className="py-2">
                {products.slice(0, 5).map((product, idx) => (
                  <li key={product.id} className="border-b border-[#1f1f1f] last:border-0">
                    <Link href={`/product/${product.id}`} className="flex items-center gap-3 px-4 py-3 hover:bg-[#1f1f1f] transition group">
                      <span className="text-sm font-bold text-[#a1a1aa] w-4">{idx + 1}</span>
                      <div className="w-10 h-10 bg-[#0a0a0a] rounded border border-[#1f1f1f] p-1 flex-shrink-0">
                        {product.imageUrl ? (
                          <img src={product.imageUrl} alt={product.name} className="w-full h-full object-contain" />
                        ) : (
                          <span className="text-xs">📦</span>
                        )}
                      </div>
                      <div className="overflow-hidden">
                        <h4 className="text-white text-sm font-medium truncate group-hover:text-[#f5c518] transition">{product.name}</h4>
                        <div className="flex text-[#f5c518] text-xs">★ 4.8</div>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Trending Now Banner */}
            <div className="bg-[#121212] border border-[#f5c518]/50 rounded-xl p-4 flex items-center gap-4 relative overflow-hidden">
              <span className="text-4xl text-[#f5c518] z-10">🔥</span>
              <div className="z-10">
                <h3 className="text-[#f5c518] font-bold text-lg leading-tight">Trending Now</h3>
                <p className="text-[#a1a1aa] text-xs">Don't Miss Out!</p>
              </div>
            </div>
          </div>

          {/* RIGHT MAIN CONTENT */}
          <div className="flex-1">
            
            {/* Filter Tabs & Sorting */}
            <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 mb-6">
              {/* Category Tabs */}
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button 
                    key={cat}
                    onClick={() => setActiveTab(cat)}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
                      activeTab === cat 
                        ? 'bg-[#f5c518] text-black' 
                        : 'bg-[#121212] text-[#a1a1aa] border border-[#1f1f1f] hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Sort Options */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-[#a1a1aa] whitespace-nowrap">Sort By:</span>
                  <select className="bg-[#121212] border border-[#1f1f1f] text-white text-sm p-2 rounded-lg focus:outline-none">
                    <option>Most Popular</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                  </select>
                </div>
                <div className="flex gap-1 bg-[#121212] border border-[#1f1f1f] p-1 rounded-lg">
                  <button className="bg-[#f5c518] text-black p-1.5 rounded"><span className="text-lg leading-none">⊞</span></button>
                  <button className="text-[#a1a1aa] hover:text-white p-1.5 rounded"><span className="text-lg leading-none">☷</span></button>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredProducts.length === 0 ? (
                 <div className="col-span-full text-center py-10 bg-[#121212] rounded-xl border border-[#1f1f1f]">
                   <p className="text-[#a1a1aa]">No products found in this category.</p>
                 </div>
              ) : (
                filteredProducts.map((product) => (
                  <div key={product.id} className="bg-[#121212] rounded-xl border border-[#1f1f1f] overflow-hidden hover:border-[#f5c518] transition group relative flex flex-col">
                    <span className="absolute top-3 left-3 bg-[#f5c518] text-black text-xs font-bold px-2 py-1 rounded z-10">
                      -{Math.floor(Math.random() * 20) + 15}%
                    </span>
                    <button className="absolute top-3 right-3 text-white hover:text-[#f5c518] z-10">♡</button>

                    <div className="h-48 bg-[#1f1f1f] relative flex items-center justify-center overflow-hidden">
                      {product.imageUrl ? (
                        <img src={product.imageUrl} alt={product.name} className="w-full h-full object-contain p-2 group-hover:scale-110 transition duration-500" />
                      ) : (
                        <span className="text-sm text-[#a1a1aa]">No Image</span>
                      )}
                    </div>
                    
                    <div className="p-4 flex flex-col flex-grow border-t border-[#1f1f1f]">
                      <h3 className="text-sm font-semibold text-white mb-1 truncate">{product.name}</h3>
                      <div className="flex text-[#f5c518] text-xs mb-3">★★★★★ <span className="text-[#a1a1aa] ml-1">4.8 ({Math.floor(Math.random() * 10) + 1}k)</span></div>
                      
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
                          <span className="text-[#f5c518]">🔥</span> {Math.floor(Math.random() * 10) + 5}.5k Sold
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