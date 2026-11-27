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

export default function DealsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 12, minutes: 45, seconds: 30 });

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(Array.isArray(data) ? data.slice(0, 4) : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        if (seconds > 0) seconds--;
        else {
          seconds = 59;
          if (minutes > 0) minutes--;
          else {
            minutes = 59;
            if (hours > 0) hours--;
            else {
              hours = 23;
              if (days > 0) days--;
            }
          }
        }
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#090909] px-4 py-7 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1440px]">
        
        {/* TOP BANNER */}
        <div className="mb-7 overflow-hidden rounded-2xl border border-[#d5ad5b]/25 bg-[radial-gradient(ellipse_at_90%_50%,rgba(196,154,67,.16),transparent_42%),linear-gradient(110deg,#171717,#0d0d0d)] px-6 py-10 sm:px-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl z-10 text-center md:text-left">
            <p className="text-[10px] font-bold uppercase tracking-[.25em] text-[#d5ad5b]">EXCLUSIVE OFFERS</p>
            <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              DEALS & <br/><span className="text-[#e8c36a]">OFFERS</span>
            </h1>
            <p className="mt-4 text-sm leading-6 text-zinc-400">Grab the Best Deals & Save Big on your favorite products.</p>
          </div>

          <div className="z-10 relative w-full md:w-1/3 flex justify-center">
             <img src="/gift.png" alt="Deals" className="w-56 object-contain drop-shadow-[0_0_30px_rgba(232,195,106,0.2)]" onError={(e) => e.currentTarget.style.display = 'none'} />
             <div className="absolute inset-0 flex items-center justify-center text-8xl opacity-20 pointer-events-none">🎁</div>
          </div>

          <div className="z-10 text-center md:text-left bg-[#111] border border-white/[.08] rounded-xl p-6">
            <p className="text-xs text-zinc-400 font-bold mb-1 uppercase tracking-wider">UP TO</p>
            <p className="text-5xl font-extrabold text-[#e8c36a] leading-none">70%</p>
            <p className="text-sm text-white font-bold mt-1 uppercase tracking-wider">OFF</p>
            <div className="mt-4 space-y-2 text-xs text-zinc-300">
              <p>✓ Flash Sales</p>
              <p>✓ Limited Time Offers</p>
              <p>✓ Special Discounts</p>
            </div>
          </div>
        </div>

        {/* FEATURES ROW */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { icon: "🏷️", title: "Mega Discounts", sub: "Save Up to 70%" },
            { icon: "⚡", title: "Flash Sales", sub: "Limited Time Deals" },
            { icon: "🎁", title: "Special Offers", sub: "Grab the Best Deals" },
            { icon: "👑", title: "Top Deals", sub: "Shop Smart & Save More" },
          ].map((item, idx) => (
            <div key={idx} className="bg-[#111] border border-white/[.08] rounded-2xl p-5 flex items-center gap-4 hover:border-[#d5ad5b]/45 transition">
              <span className="text-2xl text-[#e8c36a] bg-[#191919] p-3 rounded-xl">{item.icon}</span>
              <div>
                <h3 className="text-white font-bold text-sm">{item.title}</h3>
                <p className="text-zinc-500 text-xs mt-1">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* FLASH SALE SECTION */}
        <div className="bg-[#111] border border-white/[.08] rounded-2xl p-6 lg:p-8">
          
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <span className="text-[#e8c36a]">⚡</span> Flash Sale
              </h2>
              <p className="text-zinc-500 text-sm mt-1">Limited Time Offer – Don't Miss Out!</p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {/* Timer */}
              <div className="flex gap-2">
                {[
                  { label: "Days", value: timeLeft.days },
                  { label: "Hours", value: timeLeft.hours },
                  { label: "Min", value: timeLeft.minutes },
                  { label: "Sec", value: timeLeft.seconds },
                ].map((time, idx) => (
                  <div key={idx} className="bg-[#191919] border border-white/[.08] rounded-lg p-2 text-center min-w-[55px]">
                    <span className="block text-lg font-bold text-[#e8c36a]">{time.value.toString().padStart(2, '0')}</span>
                    <span className="text-[9px] text-zinc-500 uppercase tracking-wider">{time.label}</span>
                  </div>
                ))}
              </div>
              
              <Link href="/shop" className="rounded-full bg-[#e8c36a] text-black font-bold py-2 px-6 hover:brightness-110 transition text-sm hidden sm:block">
                View All Deals →
              </Link>
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 sm:gap-4">
            {loading ? (
               Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-72 animate-pulse rounded-2xl bg-[#151515]" />)
            ) : products.length === 0 ? (
               <div className="col-span-full text-center py-10">
                 <p className="text-zinc-500">No products found.</p>
               </div>
            ) : (
              products.map((product) => (
                <article key={product.id} className="group overflow-hidden rounded-2xl border border-white/[.08] bg-[#191919] transition hover:-translate-y-1 hover:border-[#d5ad5b]/45 flex flex-col">
                  <Link href={`/product/${product.id}`} className="block flex-grow">
                    <div className="relative flex h-40 items-center justify-center overflow-hidden bg-[#171717] sm:h-48">
                      {product.imageUrl ? (
                        <img src={product.imageUrl} alt={product.name} className="h-full w-full object-contain p-4 transition duration-500 group-hover:scale-105" />
                      ) : (
                        <span className="text-xs text-zinc-600">Image coming soon</span>
                      )}
                      <span className="absolute left-3 top-3 rounded-full bg-[#e8c36a] px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-black">
                        -{Math.floor(Math.random() * 30) + 20}%
                      </span>
                      <button className="absolute right-3 top-3 text-white hover:text-[#e8c36a]">♡</button>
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
                    <button className="w-full rounded-lg bg-gradient-to-r from-[#e8c36a] to-[#c3943d] py-2.5 text-xs font-bold text-black transition hover:brightness-110">
                      Add to cart +
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}