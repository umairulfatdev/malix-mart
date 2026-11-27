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

export default function NewArrivalsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("Latest First");

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-[#090909] px-4 py-7 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1440px]">
        
        {/* TOP BANNER */}
        <div className="mb-7 overflow-hidden rounded-2xl border border-[#d5ad5b]/25 bg-[radial-gradient(ellipse_at_90%_50%,rgba(196,154,67,.16),transparent_42%),linear-gradient(110deg,#171717,#0d0d0d)] px-6 py-10 sm:px-10 flex flex-col md:flex-row items-center justify-between min-h-[220px] gap-8">
          <div className="max-w-xl z-10 text-center md:text-left">
            <p className="text-[10px] font-bold uppercase tracking-[.25em] text-[#d5ad5b]">FRESH ARRIVALS</p>
            <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              New <span className="text-[#e8c36a]">Arrivals</span>
            </h1>
            <p className="mt-4 text-sm leading-6 text-zinc-400">Be the first to own the latest products added to our store.</p>
          </div>

          <div className="z-10 relative w-full md:w-1/3 h-40 flex justify-center items-end gap-4">
            <img src="/electronics.png" alt="New" className="h-32 object-contain drop-shadow-[0_0_20px_rgba(232,195,106,0.2)]" />
            <img src="/music.png" alt="New" className="h-40 object-contain drop-shadow-[0_0_20px_rgba(232,195,106,0.2)] z-10 -ml-6" />
          </div>
        </div>

        {/* MAIN CONTENT AREA */}
        <div className="flex flex-col lg:flex-row gap-6">
          
          {/* LEFT SIDEBAR */}
          <div className="w-full lg:w-64 flex-shrink-0 space-y-4">
            
            {/* Categories Box */}
            <div className="bg-[#111] border border-white/[.08] rounded-2xl overflow-hidden">
              <div className="text-white font-bold px-4 py-3 border-b border-white/[.08] flex items-center gap-2">
                <span className="text-xl text-[#e8c36a]">⭐</span> Categories
              </div>
              <ul className="py-2">
                <li>
                  <Link href="/shop" className="flex items-center justify-between px-4 py-2.5 text-sm bg-[#e8c36a] text-black font-bold">
                    <span className="flex items-center gap-3">
                      <span className="text-lg">⊞</span> All Products
                    </span>
                  </Link>
                </li>
                {["AirPods (12)", "Smart Watches (10)", "PlayStation (6)", "Samsung (8)", "Headphones (7)", "Accessories (9)"].map((cat) => (
                  <li key={cat}>
                    <Link href={`/category/${cat.split(" ")[0]}`} className="flex items-center justify-between px-4 py-2.5 text-sm text-zinc-400 hover:text-[#e8c36a] hover:bg-white/[.03] transition">
                      <span className="flex items-center gap-3">
                        <span className="text-lg text-[#e8c36a]">📦</span> {cat}
                      </span>
                      <span className="text-[#e8c36a] text-lg">›</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* New Arrivals Banner */}
            <div className="bg-[#111] border border-[#d5ad5b]/30 rounded-2xl p-5 relative overflow-hidden h-48 flex flex-col justify-center">
              <div className="absolute top-2 left-2 bg-[#e8c36a] text-black font-extrabold text-[10px] px-2 py-1 rounded-full z-10 tracking-wider">NEW</div>
              <h2 className="text-2xl font-black text-white mb-1 z-10 leading-tight">New<br/><span className="text-[#e8c36a]">Arrivals</span></h2>
              <p className="text-zinc-500 text-xs mb-4 z-10">Be the First to Own!</p>
              <Link href="/shop" className="inline-flex items-center justify-center bg-[#e8c36a] text-black font-bold h-10 w-10 rounded-full text-lg z-10 hover:brightness-110 transition">
                →
              </Link>
              <img src="/gift.png" alt="Gift" className="absolute -bottom-2 -right-2 w-24 opacity-60 z-0 mix-blend-lighten" onError={(e) => e.currentTarget.style.display = 'none'} />
            </div>
          </div>

          {/* RIGHT MAIN CONTENT */}
          <div className="flex-1">
            
            {/* Filter Tabs & Sorting */}
            <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 mb-6 bg-[#111] p-2 rounded-2xl border border-white/[.08]">
              {/* Filter Tabs */}
              <div className="flex flex-wrap gap-2">
                {["Latest First", "Popular", "Price: Low to High", "Price: High to Low"].map((filter) => (
                  <button 
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                      activeFilter === filter 
                        ? 'bg-[#e8c36a] text-black' 
                        : 'bg-[#191919] text-zinc-400 hover:text-white hover:border-[#d5ad5b]/40 border border-transparent'
                    }`}
                  >
                    {filter === "Latest First" && <span className="mr-1">⇅</span>}
                    {filter}
                  </button>
                ))}
              </div>

              {/* View Toggles */}
              <div className="flex gap-1 bg-[#191919] border border-white/[.08] p-1 rounded-lg">
                <button className="bg-[#e8c36a] text-black p-1.5 rounded-md"><span className="text-base leading-none">⊞</span></button>
                <button className="text-zinc-500 hover:text-white p-1.5 rounded-md"><span className="text-base leading-none">☷</span></button>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 sm:gap-4">
              {loading ? (
                 Array.from({ length: 8 }).map((_, i) => <div key={i} className="h-72 animate-pulse rounded-2xl bg-[#151515]" />)
              ) : products.length === 0 ? (
                 <div className="col-span-full text-center py-10 bg-[#111] rounded-2xl border border-white/[.08]">
                   <p className="text-zinc-500">No products found. Add products from <Link href="/admin/add-product" className="text-[#e8c36a] underline">Admin Panel</Link>.</p>
                 </div>
              ) : (
                products.map((product) => (
                  <article key={product.id} className="group overflow-hidden rounded-2xl border border-white/[.08] bg-[#111] transition hover:-translate-y-1 hover:border-[#d5ad5b]/45 flex flex-col">
                    <Link href={`/product/${product.id}`} className="block flex-grow">
                      <div className="relative flex h-40 items-center justify-center overflow-hidden bg-[#171717] sm:h-48">
                        {product.imageUrl ? (
                          <img src={product.imageUrl} alt={product.name} className="h-full w-full object-contain p-4 transition duration-500 group-hover:scale-105" />
                        ) : (
                          <span className="text-xs text-zinc-600">Image coming soon</span>
                        )}
                        <span className="absolute left-3 top-3 rounded-full bg-[#e8c36a] px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-black">
                          NEW
                        </span>
                        <button className="absolute right-3 top-3 text-white hover:text-[#e8c36a]">♡</button>
                      </div>
                      <div className="p-3 sm:p-4">
                        <p className="text-[10px] uppercase tracking-[.18em] text-zinc-500">{product.category || "MALIX PICK"}</p>
                        <h3 className="mt-2 line-clamp-2 min-h-10 text-sm font-semibold text-zinc-100 group-hover:text-[#e8c36a]">{product.name}</h3>
                        <div className="flex text-[#e8c36a] text-[10px] mt-2">★★★★★ <span className="text-zinc-500 ml-1">({Math.floor(Math.random() * 15) + 5}k)</span></div>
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
                        <span className="text-[#e8c36a]">🔥</span> {Math.floor(Math.random() * 10) + 1}.{Math.floor(Math.random() * 9) + 1}k Sold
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