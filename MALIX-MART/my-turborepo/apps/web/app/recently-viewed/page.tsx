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

export default function RecentlyViewedPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // LocalStorage se recently viewed IDs nikalein
    const viewedIds = JSON.parse(localStorage.getItem("malix_recently_viewed") || "[]");

    if (viewedIds.length > 0) {
      // Har ID ke liye product fetch karein
      Promise.all(
        viewedIds.map((id: string) =>
          fetch(`/api/products/${id}`)
            .then((res) => (res.ok ? res.json() : null))
            .catch(() => null)
        )
      ).then((data) => {
        // Filter out nulls (agar koi product delete ho gaya ho)
        setProducts(data.filter((p) => p !== null));
        setLoading(false);
      });
    } else {
      setLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#090909] px-4 py-7 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1440px]">
        
        {/* HEADER */}
        <div className="mb-8 border-b border-white/[.08] pb-6">
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl text-white">
            Recently <span className="text-[#e8c36a]">Viewed</span>
          </h1>
          <p className="mt-2 text-sm text-zinc-400">Your previously visited products.</p>
        </div>

        {/* PRODUCTS GRID */}
        {loading ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 sm:gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-72 animate-pulse rounded-2xl bg-[#151515]" />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20 bg-[#111] rounded-2xl border border-white/[.08]">
            <span className="text-6xl opacity-20 block mb-4">🕒</span>
            <h2 className="text-lg font-bold text-white mb-2">No recently viewed products</h2>
            <p className="text-sm text-zinc-500 mb-6">You haven't viewed any products yet. Start exploring!</p>
            <Link href="/shop" className="rounded-lg bg-[#e8c36a] px-6 py-2.5 text-sm font-bold text-black transition hover:brightness-110">
              Go to Shop
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 sm:gap-4">
            {products.map((product) => (
              <article key={product.id} className="group overflow-hidden rounded-2xl border border-white/[.08] bg-[#111] transition hover:-translate-y-1 hover:border-[#d5ad5b]/45 flex flex-col">
                <Link href={`/product/${product.id}`} className="block flex-grow">
                  <div className="relative flex h-40 items-center justify-center overflow-hidden bg-[#171717] sm:h-48">
                    {product.imageUrl ? (
                      <img src={product.imageUrl} alt={product.name} className="h-full w-full object-contain p-4 transition duration-500 group-hover:scale-105" />
                    ) : (
                      <span className="text-xs text-zinc-600">Image coming soon</span>
                    )}
                  </div>
                  <div className="p-3 sm:p-4">
                    <p className="text-[10px] uppercase tracking-[.18em] text-zinc-500">{product.category || "MALIX PICK"}</p>
                    <h3 className="mt-2 line-clamp-2 min-h-10 text-sm font-semibold text-zinc-100 group-hover:text-[#e8c36a]">{product.name}</h3>
                    <div className="mt-3 flex flex-wrap items-baseline gap-2">
                      <span className="text-base font-bold text-[#e8c36a]">Rs. {Number(product.price).toLocaleString("en-PK")}</span>
                      {product.originalPrice ? <span className="text-xs text-zinc-600 line-through">Rs. {Number(product.originalPrice).toLocaleString("en-PK")}</span> : null}
                    </div>
                  </div>
                </Link>
                <div className="px-3 pb-3 sm:px-4 sm:pb-4 mt-auto">
                  <Link href={`/product/${product.id}`} className="block w-full rounded-lg bg-gradient-to-r from-[#e8c36a] to-[#c3943d] py-2.5 text-center text-xs font-bold text-black transition hover:brightness-110">
                    View Product
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}