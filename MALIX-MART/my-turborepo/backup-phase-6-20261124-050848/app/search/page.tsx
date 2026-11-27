"use client";
import Link from "next/link";
import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (query) {
      fetch(`/api/search?q=${query}`)
        .then((res) => res.json())
        .then((data) => {
          setProducts(data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [query]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans py-6">
      <div className="container mx-auto px-4 flex flex-col lg:flex-row gap-6">
        
        {/* LEFT SIDEBAR - Search Suggestions */}
        <div className="w-full lg:w-64 flex-shrink-0 space-y-6">
          
          {/* Suggestions Box */}
          <div className="bg-[#121212] border border-[#f5c518] rounded-xl overflow-hidden shadow-[0_0_15px_rgba(245,197,24,0.1)]">
            <div className="bg-transparent text-white font-bold px-4 py-3 border-b border-[#1f1f1f]">
              <span className="text-xl">Search Suggestions</span>
            </div>
            <ul className="py-2">
              {["AirPods Pro", "AirPods Max", "AirPods 4", "AirPods Case", "AirPods Accessories"].map((suggestion) => (
                <li key={suggestion}>
                  <Link href={`/search?q=${suggestion}`} className="flex items-center gap-3 px-4 py-2.5 text-sm text-white hover:text-[#f5c518] hover:bg-[#1f1f1f] transition">
                    <span className="text-[#f5c518] text-lg">🔍</span> {suggestion}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Find More Banner */}
          <div className="bg-[#121212] border border-[#f5c518]/50 rounded-xl p-4 relative overflow-hidden h-48 flex flex-col justify-center">
            <h2 className="text-2xl font-extrabold text-white mb-1 z-10">Find More<br/><span className="text-[#f5c518]">With MALIX</span></h2>
            <Link href="/shop" className="inline-block bg-[#f5c518] text-black font-bold py-2 px-4 rounded-full mt-2 w-max text-sm z-10 hover:bg-[#d4a911] transition">
              Shop Now →
            </Link>
            <img src="/music.png" alt="Product" className="absolute -bottom-2 -right-2 w-32 opacity-60 z-0 object-contain" />
          </div>
        </div>

        {/* RIGHT MAIN CONTENT */}
        <div className="flex-1">
          
          {/* Header Bar */}
          <div className="bg-[#121212] border border-[#1f1f1f] rounded-xl p-4 mb-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-white mb-1">Search Results</h1>
              <p className="text-[#a1a1aa] text-sm">Showing results for "<span className="text-white">{query}</span>" ({products.length} products found)</p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-[#a1a1aa]">Sort By:</span>
                <select className="bg-[#1f1f1f] text-white text-sm p-2 rounded-lg focus:outline-none">
                  <option>Most Popular</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                </select>
              </div>
              <div className="flex gap-2">
                <button className="bg-[#f5c518] text-black p-2 rounded-lg">⊞</button>
                <button className="bg-[#1f1f1f] text-[#a1a1aa] p-2 rounded-lg hover:text-white">☷</button>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          {loading ? (
             <div className="text-center py-20 text-white">Searching...</div>
          ) : products.length === 0 ? (
            <div className="text-center py-16 bg-[#121212] rounded-2xl border border-[#1f1f1f] flex flex-col items-center">
              <div className="w-32 h-32 mb-4 bg-[#1f1f1f] rounded-full flex items-center justify-center">
                <span className="text-4xl">🔍</span>
              </div>
              <h2 className="text-xl font-bold text-white mb-2">No Search Result</h2>
              <p className="text-[#a1a1aa] mb-6">Try different keywords</p>
              <Link href="/" className="bg-[#f5c518] text-black font-bold py-2 px-6 rounded-full hover:bg-[#d4a911] transition">Search Again</Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {products.map((product: any) => (
                <div key={product.id} className="bg-[#121212] rounded-xl border border-[#1f1f1f] overflow-hidden hover:border-[#f5c518] transition group relative flex flex-col">
                  <span className="absolute top-3 left-3 bg-[#f5c518] text-black text-xs font-bold px-2 py-1 rounded z-10">-25%</span>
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
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-white min-h-screen bg-[#0a0a0a]">Loading...</div>}>
      <SearchResults />
    </Suspense>
  );
}