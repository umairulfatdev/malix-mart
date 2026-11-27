"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function DealsPage() {
  const [products, setProducts] = useState<any[]>([]);
  
  // Countdown Timer State
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 12, minutes: 45, seconds: 30 });

  useEffect(() => {
    // Products fetch karein
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => setProducts(data.slice(0, 4))) // Sirf 4 products dikhayenge
      .catch((err) => console.error(err));

    // Timer Logic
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
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans py-6">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* TOP BANNER */}
        <div className="bg-gradient-to-r from-[#121212] via-[#1a1a1a] to-[#121212] border border-[#f5c518]/30 rounded-2xl p-8 md:p-12 mb-6 relative overflow-hidden flex flex-col md:flex-row items-center justify-between min-h-[300px]">
          {/* Background Glow */}
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-[#f5c518]/20 blur-[120px] rounded-full pointer-events-none"></div>

          <div className="z-10 max-w-lg text-center md:text-left mb-8 md:mb-0">
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-2 leading-tight tracking-tight">
              DEALS & <br/>
              <span className="text-[#f5c518]">OFFERS</span>
            </h1>
            <p className="text-xl text-[#a1a1aa] mb-8 font-medium">Grab the Best Deals & Save Big!</p>
          </div>

          {/* Center Image (Gifts & Cart) */}
          <div className="z-10 relative w-full md:w-1/3 flex justify-center mb-8 md:mb-0">
            <img src="/gift.png" alt="Deals" className="w-64 object-contain drop-shadow-[0_0_30px_rgba(245,197,24,0.3)]" onError={(e) => e.currentTarget.style.display = 'none'} />
            {/* Fallback agar image na ho */}
            <div className="absolute inset-0 flex items-center justify-center text-8xl opacity-50 pointer-events-none">🎁</div>
          </div>

          {/* Right Text */}
          <div className="z-10 text-center md:text-left">
            <div className="bg-[#0a0a0a] border border-[#f5c518] rounded-xl p-4 inline-block mb-6">
              <p className="text-sm text-white font-bold mb-1">UP TO</p>
              <p className="text-6xl font-extrabold text-[#f5c518] leading-none">70%</p>
              <p className="text-lg text-white font-bold mt-1">OFF</p>
            </div>
            <ul className="space-y-3 text-sm font-medium text-white">
              <li className="flex items-center gap-2"><span className="text-[#f5c518] text-lg">✓</span> Flash Sales</li>
              <li className="flex items-center gap-2"><span className="text-[#f5c518] text-lg">✓</span> Limited Time Offers</li>
              <li className="flex items-center gap-2"><span className="text-[#f5c518] text-lg">✓</span> Special Discounts</li>
              <li className="flex items-center gap-2"><span className="text-[#f5c518] text-lg">✓</span> Big Savings</li>
            </ul>
          </div>
        </div>

        {/* FEATURES ROW (4 Boxes) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { icon: "🏷️", title: "Mega Discounts", sub: "Save Up to 70%" },
            { icon: "⚡", title: "Flash Sales", sub: "Limited Time Deals" },
            { icon: "🎁", title: "Special Offers", sub: "Grab the Best Deals" },
            { icon: "👑", title: "Top Deals", sub: "Shop Smart & Save More" },
          ].map((item, idx) => (
            <div key={idx} className="bg-[#121212] border border-[#f5c518]/30 rounded-xl p-4 flex items-center gap-4 hover:border-[#f5c518] transition">
              <span className="text-3xl text-[#f5c518] bg-[#0a0a0a] p-3 rounded-lg">{item.icon}</span>
              <div>
                <h3 className="text-white font-bold text-sm">{item.title}</h3>
                <p className="text-[#a1a1aa] text-xs">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* FLASH SALE SECTION */}
        <div className="bg-[#121212] border border-[#1f1f1f] rounded-xl p-6">
          
          {/* Flash Sale Header with Timer */}
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6 mb-8">
            <div className="flex items-center gap-3">
              <span className="text-3xl text-[#f5c518]">⚡</span>
              <div>
                <h2 className="text-2xl font-bold text-white">Flash Sale</h2>
                <p className="text-[#a1a1aa] text-sm">Limited Time Offer – Don't Miss Out!</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Countdown Timer */}
              <div className="flex gap-2">
                {[
                  { label: "Days", value: timeLeft.days },
                  { label: "Hours", value: timeLeft.hours },
                  { label: "Min", value: timeLeft.minutes },
                  { label: "Sec", value: timeLeft.seconds },
                ].map((time, idx) => (
                  <div key={idx} className="bg-[#0a0a0a] border border-[#1f1f1f] rounded-lg p-2 text-center min-w-[50px]">
                    <span className="block text-xl font-bold text-[#f5c518]">{time.value.toString().padStart(2, '0')}</span>
                    <span className="text-[10px] text-[#a1a1aa]">{time.label}</span>
                  </div>
                ))}
              </div>
              
              <Link href="/shop" className="bg-[#f5c518] text-black font-bold py-2 px-6 rounded-lg hover:bg-[#d4a911] transition ml-4 hidden md:block">
                View All Deals →
              </Link>
            </div>
          </div>

          {/* Flash Sale Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {products.length === 0 ? (
               <div className="col-span-full text-center py-10">
                 <p className="text-[#a1a1aa]">No products found. Add products from <Link href="/admin/add-product" className="text-[#f5c518] underline">Admin Panel</Link>.</p>
               </div>
            ) : (
              products.map((product: any) => (
                <div key={product.id} className="bg-[#121212] border border-[#1f1f1f] rounded-xl overflow-hidden hover:border-[#f5c518] transition group relative flex flex-col">
                  <span className="absolute top-3 left-3 bg-[#f5c518] text-black text-xs font-bold px-2 py-1 rounded z-10">
                    -{Math.floor(Math.random() * 30) + 20}%
                  </span>
                  <button className="absolute top-3 right-3 text-white hover:text-[#f5c518] z-10">♡</button>

                  <div className="h-48 bg-[#1f1f1f] relative flex items-center justify-center overflow-hidden">
                    {product.imageUrl ? (
                      <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                    ) : (
                      <span className="text-sm text-[#a1a1aa]">No Image</span>
                    )}
                  </div>
                  
                  <div className="p-4 flex flex-col flex-grow">
                    <h3 className="text-sm font-semibold text-white mb-1 truncate">{product.name}</h3>
                    <div className="flex text-[#f5c518] text-xs mb-2">★★★★★ <span className="text-[#a1a1aa] ml-1">(4.5)</span></div>
                    
                    <div className="mt-auto">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-lg font-bold text-[#f5c518]">Rs. {product.price}</span>
                        {product.originalPrice && (
                          <span className="text-xs text-[#a1a1aa] line-through">Rs. {product.originalPrice}</span>
                        )}
                      </div>
                      <button className="w-full bg-[#f5c518] text-black font-bold py-2 rounded-lg hover:bg-[#d4a911] transition flex items-center justify-center gap-2 text-sm">
                        🛒 Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}