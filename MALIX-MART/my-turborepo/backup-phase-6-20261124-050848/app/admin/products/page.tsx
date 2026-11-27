"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      // Filhal sirf frontend se delete kar rahe hain, API baad mein banayenge
      setProducts(products.filter(p => p.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-[#f5c518]">All Products</h1>
            <p className="text-[#a1a1aa] mt-1">Manage your store inventory</p>
          </div>
          <div className="flex gap-4">
            <Link href="/admin" className="text-sm text-[#a1a1aa] hover:text-white transition bg-[#1f1f1f] px-4 py-2 rounded-lg">
              ← Back
            </Link>
            <Link href="/admin/add-product" className="bg-[#f5c518] text-black font-bold py-2 px-6 rounded-lg hover:bg-[#d4a911] transition">
              + Add Product
            </Link>
          </div>
        </div>

        {loading ? (
          <p className="text-center text-[#a1a1aa]">Loading products...</p>
        ) : products.length === 0 ? (
          <div className="text-center py-16 bg-[#121212] rounded-2xl border border-[#1f1f1f]">
            <p className="text-[#a1a1aa] mb-4">No products found.</p>
            <Link href="/admin/add-product" className="text-[#f5c518] hover:underline">Add your first product</Link>
          </div>
        ) : (
          <div className="bg-[#121212] rounded-2xl border border-[#1f1f1f] overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-[#0a0a0a] border-b border-[#1f1f1f]">
                <tr>
                  <th className="p-4 text-[#a1a1aa] font-medium">Product</th>
                  <th className="p-4 text-[#a1a1aa] font-medium">Category</th>
                  <th className="p-4 text-[#a1a1aa] font-medium">Price</th>
                  <th className="p-4 text-[#a1a1aa] font-medium">Stock</th>
                  <th className="p-4 text-[#a1a1aa] font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-b border-[#1f1f1f] hover:bg-[#1a1a1a] transition">
                    <td className="p-4 flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#1f1f1f] rounded overflow-hidden">
                        {product.imageUrl && <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />}
                      </div>
                      <span className="font-medium">{product.name}</span>
                    </td>
                    <td className="p-4 text-[#a1a1aa]">{product.category}</td>
                    <td className="p-4 text-[#f5c518]">Rs. {product.price}</td>
                    <td className="p-4 text-[#a1a1aa]">{product.stock}</td>
                    <td className="p-4">
                      <button onClick={() => handleDelete(product.id)} className="text-red-500 hover:text-red-400 text-sm">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}