"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function CategoryPage() {
  const params = useParams();
  const categoryName = params.slug as string;
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (categoryName) {
      fetch(`/api/products?category=${categoryName}`)
        .then((res) => res.json())
        .then((data) => {
          setProducts(data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [categoryName]);

  // URL ki slug ko Capitalize karna (jaise electronics -> Electronics)
  const formattedTitle = categoryName ? categoryName.charAt(0).toUpperCase() + categoryName.slice(1) : "All Products";

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans py-6">
      <div className="container mx-auto px-4 flex flex-col lg:flex-row gap-6">
        
        {/* LEFT SIDEBAR */}
        <div className="w-full lg:w-64 flex-shrink-0 space-y-6">
          {/* Categories Box */}
          <div className="bg-[#121212] border border-[#f5c518] rounded-xl overflow-hidden shadow-[0_0_15px_rgba(245,197,24,0.1)]">
            <div className="bg-transparent text-white font-bold px-4 py-3 border-b border-[#1f1f1f] flex items-center justify-between">
              <span className="text-xl">Categories</span>
            </div>
            <ul className="py-2">
              {["Electronics", "Fashion & Clothing", "Home & Living", "Beauty & Health", "Sports & Fitness", "Toys & Games", "Books & Stationery", "Accessories"].map((cat) => (
                <li key={cat}>
                  <Link href={`/category/${cat}`} className={`flex items-center justify-between px-4 py-2.5 text-sm transition ${formattedTitle === cat ? 'bg-[#f5c518] text-black font-bold' : 'text-white hover:text-[#f5c518] hover:bg-[#1f1f1f]'}`}>
                    <span className="flex items-center gap-3">
                      <span className="text-lg">📦</span> {cat}
                    </span>
                    <span className="text-lg">›</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Filter By Price Box */}
          <div className="bg-[#121212] border border-[#1f1f1f] rounded-xl p-4">
            <h3 className="text-white font-bold mb-4 flex items-center justify-between">
              Filter By Price <span className="text-[#a1a1aa]">›</span>
            </h3>
            <input type="range" min="0" max="500000" className="w-full accent-[#f5c518] mb-2" />
            <div className="flex justify-between text-xs text-[#a1a1aa] mb-4">
              <span>Rs. 0</span>
              <span>Rs. 500,000</span>
            </div>
            <button className="w-full bg-[#f5c518] text-black font-bold py-2 rounded-lg hover:bg-[#d4a911] transition flex items-center justify-center gap-2">
              🛒 Filter
            </button>
          </div>

          {/* Brands Box */}
          <div className="bg-[#121212] border border-[#1f1f1f] rounded-xl p-4">
            <h3 className="text-white font-bold mb-4 flex items-center justify-between">
              Brands <span className="text-[#a1a1aa]">›</span>
            </h3>
            <div className="space-y-2 text-sm text-[#a1a1aa]">
              {["Apple (25)", "Samsung (20)", "Sony (15)", "Dell (12)", "HP (10)", "Others (18)"].map((brand) => (
                <label key={brand} className="flex items-center gap-2 cursor-pointer hover:text-white transition">
                  <input type="checkbox" className="accent-[#f5c518] w-4 h-4 rounded" />
                  {brand}
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT MAIN CONTENT */}
        <div className="flex-1">
          
          {/* Top Banner */}
          <div className="bg-gradient-to-r from-[#121212] via-[#1a1a1a] to-[#121212] border border-[#f5c518]/30 rounded-xl p-8 mb-6 relative overflow-hidden flex flex-col justify-center min-h-[160px]">
            <div className="z-10">
              <div className="text-sm text-[#a1a1aa] mb-2 flex items-center gap-2">
                <Link href="/" className="hover:text-[#f5c518]">Home</Link> <span>›</span> <span className="text-[#f5c518]">{formattedTitle}</span>
              </div>
              <h1 className="text-4xl font-extrabold text-[#f5c518] mb-2">{formattedTitle}</h1>
              <p className="text-white font-medium text-lg">Latest Gadgets & Smart Devices</p>
            </div>
            {/* Right Side Images Placeholder */}
            <div className="absolute right-0 top-0 h-full w-1/2 flex justify-end items-center opacity-80 pointer-events-none">
              <img src="/electronics.png" alt="Banner" className="h-full object-cover mask-image-gradient" style={{ WebkitMaskImage: 'linear-gradient(to left, black, transparent)' }} />
            </div>
          </div>

          {/* Controls (Showing results, Sort, View) */}
          <div className="flex flex-col md:flex-row justify-between items-center bg-[#121212] border border-[#1f1f1f] rounded-xl p-3 mb-6 gap-4">
            <p className="text-sm text-[#a1a1aa]">Showing <span className="text-white">1-{products.length}</span> of {products.length} products</p>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-[#a1a1aa]">Sort By:</span>
                <select className="bg-[#1f1f1f] text-white text-sm p-2 rounded-lg focus:outline-none">
                  <option>Most Popular</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest First</option>
                </select>
              </div>
              <div className="flex gap-2">
                <button className="bg-[#f5c518] text-black p-2 rounded-lg">⊞</button>
                <button className="bg-[#1f1f1f] text-[#a1a1aa] p-2 rounded-lg hover:text-white">☷</button>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {loading ? (
              <div className="col-span-full text-center py-10 bg-[#121212] rounded-xl border border-[#1f1f1f]">
                <p className="text-[#a1a1aa]">Loading products...</p>
              </div>
            ) : products.length === 0 ? (
               <div className="col-span-full text-center py-10 bg-[#121212] rounded-xl border border-[#1f1f1f]">
                 <p className="text-[#a1a1aa]">No products found in this category. Add products from <Link href="/admin/add-product" className="text-[#f5c518] underline">Admin Panel</Link>.</p>
               </div>
            ) : (
              products.map((product) => (
                <div key={product.id} className="bg-[#121212] rounded-xl border border-[#1f1f1f] overflow-hidden hover:border-[#f5c518] transition group relative flex flex-col">
                  {/* Discount Badge */}
                  <span className="absolute top-3 left-3 bg-[#f5c518] text-black text-xs font-bold px-2 py-1 rounded z-10">
                    -20%
                  </span>
                  {/* Heart Icon */}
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

          {/* Pagination */}
          <div className="flex justify-center mt-8 gap-2">
            <button className="w-8 h-8 flex items-center justify-center rounded bg-[#f5c518] text-black font-bold">1</button>
            <button className="w-8 h-8 flex items-center justify-center rounded bg-[#1f1f1f] text-white hover:bg-[#2a2a2a]">2</button>
            <button className="w-8 h-8 flex items-center justify-center rounded bg-[#1f1f1f] text-white hover:bg-[#2a2a2a]">3</button>
            <button className="w-8 h-8 flex items-center justify-center rounded bg-[#1f1f1f] text-white hover:bg-[#2a2a2a]">...</button>
            <button className="w-8 h-8 flex items-center justify-center rounded bg-[#1f1f1f] text-white hover:bg-[#2a2a2a]">›</button>
          </div>

        </div>
      </div>
    </div>
  );
}