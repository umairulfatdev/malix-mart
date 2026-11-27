"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function SmartRecommendations({ currentCategory }: { currentCategory: string }) {
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/products').then(res => res.json()).then(data => {
      const filtered = data.filter((p: any) => p.category === currentCategory).slice(0, 4);
      setProducts(filtered);
    });
  }, [currentCategory]);

  if (products.length === 0) return null;

  return (
    <div className="mt-12">
      <h2 className="text-xl font-bold text-white mb-4">You May Also <span className="text-[#e8c36a]">Like</span></h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {products.map((p: any) => (
          <Link href={`/product/${p.id}`} key={p.id} className="bg-[#111] border border-white/[.08] rounded-xl overflow-hidden hover:border-[#e8c36a] transition group">
            <div className="h-32 bg-[#191919] flex items-center justify-center"><img src={p.imageUrl} alt={p.name} className="h-full object-contain p-2 group-hover:scale-105 transition" /></div>
            <div className="p-3"><h3 className="text-sm font-semibold text-white truncate">{p.name}</h3><p className="text-[#e8c36a] font-bold mt-1">Rs. {p.price}</p></div>
          </Link>
        ))}
      </div>
    </div>
  );
}