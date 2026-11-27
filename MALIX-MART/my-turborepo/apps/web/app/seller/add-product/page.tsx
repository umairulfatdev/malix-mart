"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SellerAddProductPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ name: "", category: "Electronics", price: "", stock: "", imageUrl: "", description: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      alert("Product submitted for approval!");
      router.push('/seller/products');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#090909] px-4 py-7 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl bg-[#111] border border-white/[.08] rounded-2xl p-8">
        <h1 className="text-2xl font-black mb-6">Add New <span className="text-[#e8c36a]">Product</span></h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div><label className="block text-xs text-zinc-500 mb-1">Product Name</label><input type="text" required onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-[#191919] border border-white/[.1] rounded-lg p-3 text-sm focus:border-[#e8c36a] outline-none" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-xs text-zinc-500 mb-1">Category</label><select onChange={e => setFormData({...formData, category: e.target.value})} className="w-full bg-[#191919] border border-white/[.1] rounded-lg p-3 text-sm focus:border-[#e8c36a] outline-none"><option>Electronics</option><option>Fashion</option><option>Home</option></select></div>
            <div><label className="block text-xs text-zinc-500 mb-1">Price (Rs)</label><input type="number" required onChange={e => setFormData({...formData, price: e.target.value})} className="w-full bg-[#191919] border border-white/[.1] rounded-lg p-3 text-sm focus:border-[#e8c36a] outline-none" /></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-xs text-zinc-500 mb-1">Stock</label><input type="number" required onChange={e => setFormData({...formData, stock: e.target.value})} className="w-full bg-[#191919] border border-white/[.1] rounded-lg p-3 text-sm focus:border-[#e8c36a] outline-none" /></div>
            <div><label className="block text-xs text-zinc-500 mb-1">Image URL</label><input type="text" onChange={e => setFormData({...formData, imageUrl: e.target.value})} className="w-full bg-[#191919] border border-white/[.1] rounded-lg p-3 text-sm focus:border-[#e8c36a] outline-none" placeholder="/electronics.png" /></div>
          </div>
          <div><label className="block text-xs text-zinc-500 mb-1">Description</label><textarea rows={3} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-[#191919] border border-white/[.1] rounded-lg p-3 text-sm focus:border-[#e8c36a] outline-none"></textarea></div>
          <button type="submit" disabled={loading} className="bg-[#e8c36a] text-black font-bold w-full py-3 rounded-lg text-sm hover:brightness-110 mt-2">{loading ? "Uploading..." : "Upload Product"}</button>
        </form>
      </div>
    </div>
  );
}