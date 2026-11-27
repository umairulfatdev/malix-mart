"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useCart } from "../../context/CartContext";

type Product = { id: string; name: string; price: number; originalPrice?: number | null; imageUrl?: string | null; category?: string };

const categories = ["Electronics", "Fashion & Clothing", "Home & Living", "Beauty & Health", "Sports & Fitness", "Toys & Games", "Books & Stationery", "Accessories"];

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(500000);
  const [selectedCategory, setSelectedCategory] = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    let active = true;
    fetch("/api/products")
      .then((res) => { if (!res.ok) throw new Error("Unable to load products"); return res.json(); })
      .then((data) => { if (active) setProducts(Array.isArray(data) ? data : []); })
      .catch(() => { if (active) setError(true); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const visibleProducts = useMemo(() => {
    let result = products.filter((product) => Number(product.price) <= maxPrice);
    if (selectedCategory) result = result.filter(p => p.category === selectedCategory);
    if (sort === "low") result.sort((a,b) => Number(a.price)-Number(b.price));
    if (sort === "high") result.sort((a,b) => Number(b.price)-Number(a.price));
    if (sort === "name") result.sort((a,b) => a.name.localeCompare(b.name));
    return result;
  }, [products, maxPrice, sort, selectedCategory]);

  return (
    <div className="min-h-screen bg-[#090909] px-4 py-7 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-7 overflow-hidden rounded-2xl border border-[#d5ad5b]/25 bg-[radial-gradient(ellipse_at_90%_50%,rgba(196,154,67,.16),transparent_42%),linear-gradient(110deg,#171717,#0d0d0d)] px-6 py-9 sm:px-10">
          <p className="text-[10px] font-bold uppercase tracking-[.25em] text-[#d5ad5b]">THE MALIX MARKETPLACE</p>
          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Explore the <span className="text-[#e8c36a]">collection.</span></h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-zinc-400">Find everyday essentials, standout products and new favorites across the MALIX marketplace.</p>
          <p className="mt-5 text-xs text-zinc-500"><Link href="/" className="hover:text-[#e8c36a]">Home</Link><span className="mx-2">/</span><span className="text-zinc-300">Shop</span></p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">
          <aside className="space-y-4">
            <section className="rounded-2xl border border-white/[.08] bg-[#111] p-5">
              <h2 className="mb-4 text-xs font-bold uppercase tracking-[.18em] text-[#e8c36a]">Shop categories</h2>
              <ul className="space-y-1">
                <li>
                  <button onClick={() => setSelectedCategory("")} className={`w-full flex items-center justify-between rounded-lg px-3 py-2.5 text-sm transition ${selectedCategory === "" ? 'bg-[#e8c36a] text-black font-bold' : 'text-zinc-400 hover:bg-white/[.04] hover:text-[#e8c36a]'}`}>
                    <span>All Products</span>
                  </button>
                </li>
                {categories.map((category) => (
                  <li key={category}>
                    <button onClick={() => setSelectedCategory(category)} className={`w-full flex items-center justify-between rounded-lg px-3 py-2.5 text-sm transition ${selectedCategory === category ? 'bg-[#e8c36a] text-black font-bold' : 'text-zinc-400 hover:bg-white/[.04] hover:text-[#e8c36a]'}`}>
                      <span>{category}</span><span>›</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
            <section className="rounded-2xl border border-white/[.08] bg-[#111] p-5">
              <div className="mb-4 flex items-center justify-between"><h2 className="text-xs font-bold uppercase tracking-[.18em] text-[#e8c36a]">Price range</h2><span className="text-xs text-zinc-500">PKR</span></div>
              <input aria-label="Maximum price" type="range" min="0" max="500000" step="5000" value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="w-full accent-[#d5ad5b]" />
              <div className="mt-2 flex justify-between text-xs text-zinc-500"><span>Rs. 0</span><span>Rs. {maxPrice.toLocaleString("en-PK")}</span></div>
              <button onClick={() => { setMaxPrice(500000); setSelectedCategory(""); }} className="mt-4 w-full rounded-lg border border-[#d5ad5b]/30 py-2 text-xs font-semibold text-[#e8c36a] transition hover:bg-[#d5ad5b]/10">Reset filters</button>
            </section>
          </aside>

          <section className="min-w-0">
            <div className="mb-5 flex flex-col justify-between gap-3 rounded-xl border border-white/[.07] bg-[#111] p-4 sm:flex-row sm:items-center">
              <div><h2 className="font-semibold text-white">{selectedCategory || "All products"}</h2><p className="mt-1 text-xs text-zinc-500">{loading ? "Loading products…" : `${visibleProducts.length} products available`}</p></div>
              <label className="flex items-center gap-3 text-xs text-zinc-400">Sort by <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-lg border border-white/10 bg-[#1b1b1b] px-3 py-2 text-xs text-white outline-none focus:border-[#d5ad5b]"><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="name">Name: A to Z</option></select></label>
            </div>

            {loading ? <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">{Array.from({length:8}).map((_,i)=><div key={i} className="h-72 animate-pulse rounded-2xl bg-[#151515]"/>)}</div> :
             error ? <div className="rounded-2xl border border-red-900/40 bg-[#151010] p-10 text-center"><p className="font-semibold">Products could not be loaded.</p><button onClick={() => window.location.reload()} className="mt-4 rounded-full border border-[#d5ad5b]/40 px-5 py-2 text-sm text-[#e8c36a]">Try again</button></div> :
             visibleProducts.length === 0 ? <div className="rounded-2xl border border-white/[.08] bg-[#111] p-12 text-center"><p className="font-semibold">No products found with these filters.</p><button onClick={() => { setMaxPrice(500000); setSelectedCategory(""); }} className="mt-3 text-sm text-[#e8c36a] underline">Clear filters</button><p className="mt-3 text-xs text-zinc-500">You can add products from the <Link href="/admin/add-product" className="text-[#e8c36a] underline">Admin Panel</Link>.</p></div> :
             <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4">{visibleProducts.map((product) => <article key={product.id} className="group overflow-hidden rounded-2xl border border-white/[.08] bg-[#111] transition hover:-translate-y-1 hover:border-[#d5ad5b]/45">
                <Link href={`/product/${product.id}`} className="block"><div className="flex h-36 items-center justify-center bg-[#191919] sm:h-48">{product.imageUrl ? <img src={product.imageUrl} alt={product.name} className="h-full w-full object-contain p-3 transition duration-500 group-hover:scale-105"/> : <span className="text-xs text-zinc-600">Image coming soon</span>}</div>
                <div className="p-3 sm:p-4"><p className="text-[9px] uppercase tracking-[.16em] text-zinc-500">{product.category || "MALIX PICK"}</p><h3 className="mt-2 line-clamp-2 min-h-10 text-sm font-semibold text-zinc-100 group-hover:text-[#e8c36a]">{product.name}</h3><p className="mt-3 font-bold text-[#e8c36a]">Rs. {Number(product.price).toLocaleString("en-PK")}</p>{product.originalPrice ? <p className="mt-1 text-xs text-zinc-600 line-through">Rs. {Number(product.originalPrice).toLocaleString("en-PK")}</p> : null}</div></Link>
                <div className="px-3 pb-3 sm:px-4 sm:pb-4"><button onClick={() => addToCart({id:product.id,name:product.name,price:Number(product.price),imageUrl:product.imageUrl || "",quantity:1})} className="w-full rounded-lg bg-gradient-to-r from-[#e8c36a] to-[#c3943d] py-2.5 text-xs font-bold text-black transition hover:brightness-110">Add to cart +</button></div>
              </article>)}</div>}
          </section>
        </div>
      </div>
    </div>
  );
}