"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "../../context/CartContext";

type Product = {
  id: string;
  name: string;
  price: number;
  originalPrice?: number | null;
  imageUrl?: string | null;
  category?: string;
  description?: string | null;
  stock?: number;
};

export default function ComparePage() {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => {
        setAllProducts(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleAddProduct = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const product = allProducts.find(p => p.id === e.target.value);
    if (product && !selectedProducts.find(p => p.id === product.id) && selectedProducts.length < 4) {
      setSelectedProducts([...selectedProducts, product]);
    }
    e.target.value = ""; // Reset select
  };

  const removeProduct = (id: string) => {
    setSelectedProducts(selectedProducts.filter(p => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#090909] px-4 py-7 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1440px]">
        
        {/* HEADER */}
        <div className="mb-8">
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl text-white">
            Compare <span className="text-[#e8c36a]">Products</span>
          </h1>
          <p className="mt-2 text-sm text-zinc-400">Compare specifications, features and prices to find the best product for you.</p>
        </div>

        {/* ADD PRODUCT TO COMPARE */}
        <div className="mb-6 bg-[#111] border border-white/[.08] rounded-2xl p-6 flex flex-col md:flex-row items-center gap-4">
          <label className="text-sm font-semibold text-zinc-300 whitespace-nowrap">Select a product to compare:</label>
          <select 
            onChange={handleAddProduct}
            className="w-full md:w-auto md:min-w-[300px] bg-[#191919] border border-white/[.1] text-white text-sm p-3 rounded-lg focus:outline-none focus:border-[#e8c36a]"
            disabled={selectedProducts.length >= 4}
          >
            <option value="">-- Choose Product --</option>
            {allProducts.map(p => (
              <option key={p.id} value={p.id}>{p.name} (Rs. {p.price})</option>
            ))}
          </select>
          <p className="text-xs text-zinc-500">You can compare up to 4 products.</p>
        </div>

        {/* COMPARISON TABLE */}
        {selectedProducts.length === 0 ? (
          <div className="text-center py-20 bg-[#111] rounded-2xl border border-white/[.08]">
            <span className="text-6xl opacity-20 block mb-4">⚖️</span>
            <h2 className="text-lg font-bold text-white mb-2">No products to compare</h2>
            <p className="text-sm text-zinc-500 mb-6">Select products from the dropdown above to start comparing.</p>
            <Link href="/shop" className="rounded-lg bg-[#e8c36a] px-6 py-2.5 text-sm font-bold text-black transition hover:brightness-110">
              Go to Shop
            </Link>
          </div>
        ) : (
          <div className="bg-[#111] border border-white/[.08] rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr>
                    <th className="p-4 bg-[#191919] border-b border-white/[.08] w-48 text-xs font-bold uppercase tracking-wider text-zinc-500">Features</th>
                    {selectedProducts.map((p) => (
                      <th key={p.id} className="p-4 bg-[#191919] border-b border-white/[.08] min-w-[200px] relative">
                        <button onClick={() => removeProduct(p.id)} className="absolute top-2 right-2 text-zinc-500 hover:text-red-500 transition">
                          ✕
                        </button>
                        <div className="w-24 h-24 mx-auto mb-3">
                          {p.imageUrl ? <img src={p.imageUrl} alt={p.name} className="w-full h-full object-contain" /> : <span className="text-xs text-zinc-600 flex h-full items-center justify-center">No Image</span>}
                        </div>
                        <Link href={`/product/${p.id}`} className="text-sm font-bold text-white hover:text-[#e8c36a] transition block text-center line-clamp-2">{p.name}</Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="text-sm text-zinc-300">
                  {/* Price */}
                  <tr>
                    <td className="p-4 border-b border-white/[.05] font-semibold text-zinc-500">Price</td>
                    {selectedProducts.map((p) => (
                      <td key={p.id} className="p-4 border-b border-white/[.05] text-center">
                        <div className="text-lg font-bold text-[#e8c36a]">Rs. {Number(p.price).toLocaleString("en-PK")}</div>
                        {p.originalPrice ? <div className="text-xs text-zinc-600 line-through mt-1">Rs. {Number(p.originalPrice).toLocaleString("en-PK")}</div> : null}
                      </td>
                    ))}
                  </tr>
                  
                  {/* Category */}
                  <tr>
                    <td className="p-4 border-b border-white/[.05] font-semibold text-zinc-500">Category</td>
                    {selectedProducts.map((p) => (
                      <td key={p.id} className="p-4 border-b border-white/[.05] text-center">{p.category || "MALIX PICK"}</td>
                    ))}
                  </tr>
                  
                  {/* Stock */}
                  <tr>
                    <td className="p-4 border-b border-white/[.05] font-semibold text-zinc-500">Availability</td>
                    {selectedProducts.map((p) => (
                      <td key={p.id} className="p-4 border-b border-white/[.05] text-center">
                        {p.stock && p.stock > 0 ? <span className="text-green-500">In Stock</span> : <span className="text-red-500">Out of Stock</span>}
                      </td>
                    ))}
                  </tr>

                  {/* Description */}
                  <tr>
                    <td className="p-4 border-b border-white/[.05] font-semibold text-zinc-500">Description</td>
                    {selectedProducts.map((p) => (
                      <td key={p.id} className="p-4 border-b border-white/[.05] text-center text-xs text-zinc-400 leading-relaxed">
                        {p.description || "No description available."}
                      </td>
                    ))}
                  </tr>

                  {/* Add to Cart Button Row */}
                  <tr>
                    <td className="p-4"></td>
                    {selectedProducts.map((p) => (
                      <td key={p.id} className="p-4 text-center">
                        <button onClick={() => addToCart({ id: p.id, name: p.name, price: Number(p.price), imageUrl: p.imageUrl || "", quantity: 1 })} className="w-full rounded-lg bg-gradient-to-r from-[#e8c36a] to-[#c3943d] py-2.5 text-xs font-bold text-black transition hover:brightness-110">
                          Add to Cart +
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}