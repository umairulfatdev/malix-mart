"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

type Product = {
  id: string;
  name: string;
  price: number;
  originalPrice?: number | null;
  imageUrl?: string | null;
  category?: string;
};

export default function TrendingPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("All Products");

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filteredProducts = activeTab === "All Products" 
    ? products 
    : products.filter((p: Product) => p.category === activeTab);

  const categories = ["All Products", "Electronics", "Fashion", "Home & Living", "Sports", "Beauty", "Toys"];

  return (
    <div className="min-h-screen bg-[#090909] px-4 py-7 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1440px]">
        
        {/* TOP BANNER */}
        <div className="mb-7 overflow-hidden rounded-2xl border border-[#d5ad5b]/25 bg-[radial-gradient(ellipse_at_90%_50%,rgba(196,154,67,.16),transparent_42%),linear-gradient(110deg,#171717,#0d0d0d)] px-6 py-10 sm:px-10 flex flex-col md:flex-row items-center justify-between min-h-[220px] gap-8">
          <div className="max-w-xl z-10 text-center md:text-left">
            <p className="text-[10px] font-bold uppercase tracking-[.25em] text-[#d5ad5b]">DISCOVER WHAT'S HOT</p>
            <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              Trending <span className="text-[#e8c36a]">Products</span>
            </h1>
            <p className="mt-4 text-sm leading-6 text-zinc-400">The most popular products right now. Don't miss out!</p>
          </div>

          <div className="z-10 relative w-full md:w-1/3 flex justify-center">
             <img src="/electronics.png" alt="Trending" className="h-40 object-contain drop-shadow-[0_0_20px_rgba(232,195,106,0.2)]" onError={(e) => e.currentTarget.style.display = 'none'} />
             <div className="absolute inset-0 flex items-center justify-center text-8xl opacity-20 pointer-events-none">🔥</div>
          </div>
        </div>

        {/* MAIN CONTENT AREA */}
        <div className="flex flex-col lg:flex-row gap-6">
          
          {/* LEFT SIDEBAR - Top Trending List */}
          <div className="w-full lg:w-64 flex-shrink-0 space-y-4">
            <div className="bg-[#111] border border-white/[.08] rounded-2xl overflow-hidden">
              <div className="text-white font-bold px-4 py-3 border-b border-white/[.08] flex items-center gap-2">
                <span className="text-xl text-[#e8c36a]">🔥</span> Top Trending
              </div>
              <ul className="py-2">
                {loading ? (
                   <li className="px-4 py-3 text-xs text-zinc-500">Loading...</li>
                ) : products.slice(0, 5).map((product, idx) => (
                  <li key={product.id} className="border-b border-white/[.05] last:border-0">
                    <Link href={`/product/${product.id}`} className="flex items-center gap-3 px-4 py-3 hover:bg-white/[.03] transition group">
                      <span className="text-sm font-bold text-zinc-500 w-4">{idx + 1}</span>
                      <div className="w-10 h-10 bg-[#191919] rounded-lg border border-white/[.08] p-1 flex-shrink-0">
                        {product.imageUrl ? (
                          <img src={product.imageUrl} alt={product.name} className="w-full h-full object-contain" />
                        ) : (
                          <span className="text-xs">📦</span>
                        )}
                      </div>
                      <div className="overflow-hidden">
                        <h4 className="text-zinc-300 text-sm font-medium truncate group-hover:text-[#e8c36a] transition">{product.name}</h4>
                        <div className="flex text-[#e8c36a] text-xs mt-0.5">★ 4.8</div>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Trending Now Banner */}
            <div className="bg-[#111] border border-[#d5ad5b]/30 rounded-2xl p-5 flex items-center gap-4 relative overflow-hidden">
              <span className="text-3xl text-[#e8c36a] z-10">🔥</span>
              <div className="z-10">
                <h3 className="text-[#e8c36a] font-bold text-sm">Trending Now</h3>
                <p className="text-zinc-500 text-xs mt-1">Don't Miss Out!</p>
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
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition ${
                      activeTab === cat 
                        ? 'bg-[#e8c36a] text-black' 
                        : 'bg-[#111] text-zinc-400 border border-white/[.08] hover:text-white hover:border-[#d5ad5b]/40'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Sort Options */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-zinc-500 whitespace-nowrap">Sort By:</span>
                  <select className="bg-[#111] border border-white/[.08] text-white text-xs p-2 rounded-lg focus:outline-none focus:border-[#d5ad5b]">
                    <option>Most Popular</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                  </select>
                </div>
                <div className="flex gap-1 bg-[#111] border border-white/[.08] p-1 rounded-lg">
                  <button className="bg-[#e8c36a] text-black p-1.5 rounded-md"><span className="text-base leading-none">⊞</span></button>
                  <button className="text-zinc-500 hover:text-white p-1.5 rounded-md"><span className="text-base leading-none">☷</span></button>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 sm:gap-4">
              {loading ? (
                 Array.from({ length: 8 }).map((_, i) => <div key={i} className="h-72 animate-pulse rounded-2xl bg-[#151515]" />)
              ) : filteredProducts.length === 0 ? (
                 <div className="col-span-full text-center py-10 bg-[#111] rounded-2xl border border-white/[.08]">
                   <p className="text-zinc-500">No products found in this category.</p>
                 </div>
              ) : (
                filteredProducts.map((product) => (
                  <article key={product.id} className="group overflow-hidden rounded-2xl border border-white/[.08] bg-[#111] transition hover:-translate-y-1 hover:border-[#d5ad5b]/45 flex flex-col">
                    <Link href={`/product/${product.id}`} className="block flex-grow">
                      <div className="relative flex h-40 items-center justify-center overflow-hidden bg-[#171717] sm:h-48">
                        {product.imageUrl ? (
                          <img src={product.imageUrl} alt={product.name} className="h-full w-full object-contain p-4 transition duration-500 group-hover:scale-105" />
                        ) : (
                          <span className="text-xs text-zinc-600">Image coming soon</span>
                        )}
                        <span className="absolute left-3 top-3 rounded-full bg-[#e8c36a] px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-black">
                          -{Math.floor(Math.random() * 20) + 15}%
                        </span>
                        <button className="absolute right-3 top-3 text-white hover:text-[#e8c36a]">♡</button>
                      </div>
                      <div className="p-3 sm:p-4">
                        <p className="text-[10px] uppercase tracking-[.18em] text-zinc-500">{product.category || "MALIX PICK"}</p>
                        <h3 className="mt-2 line-clamp-2 min-h-10 text-sm font-semibold text-zinc-100 group-hover:text-[#e8c36a]">{product.name}</h3>
                        <div className="flex text-[#e8c36a] text-[10px] mt-2">★★★★★ <span className="text-zinc-500 ml-1">4.8 ({Math.floor(Math.random() * 10) + 1}k)</span></div>
                        <div className="mt-3 flex flex-wrap items-baseline gap-2">
                          <span className="text-base font-bold text-[#e8c36a]">Rs. {Number(product.price).toLocaleString("en-PK")}</span>
                          {product.originalPrice ? <span className="text-xs text-zinc-600 line-through">Rs. {Number(product.originalPrice).toLocaleString("en-PK")}</span> : null}
                        </div>
                      </div>
                    </Link>
                    <div className="px-3 pb-3 sm:px-4 sm:pb-4 mt-auto">
                      <button className="w-full rounded-lg bg-gradient-to-r from-[#e8c36a] to-[#c3943d] py-2.5 text-xs font-bold text-black transition hover:brightness-110">
                        Add to cart +
                      </button>
                      <div className="flex items-center justify-center gap-1 mt-2 text-[10px] text-zinc-500">
                        <span className="text-[#e8c36a]">🔥</span> {Math.floor(Math.random() * 10) + 5}.5k Sold
                      </div>
                    </div>
                  </article>
                ))
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}