"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SellerRegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ storeName: "", email: "", phone: "", description: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("Sending application...");
    setTimeout(() => {
      setMessage("Application submitted! Our team will review it.");
      setLoading(false);
      setTimeout(() => router.push('/login'), 2000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#090909] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg bg-[#111] border border-white/[.08] rounded-2xl p-8 relative overflow-hidden">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black text-white">Become a <span className="text-[#e8c36a]">Seller</span></h1>
          <p className="text-sm text-zinc-400 mt-2">Apply to start selling on MALIX MART</p>
        </div>

        {message && <div className="bg-green-500/10 border border-green-500/20 text-green-500 text-sm p-3 rounded-lg mb-6 text-center">{message}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div><label className="block text-xs text-zinc-500 mb-1">Store Name</label><input type="text" required value={formData.storeName} onChange={(e) => setFormData({...formData, storeName: e.target.value})} className="w-full bg-[#191919] border border-white/[.1] rounded-lg p-3 text-sm text-white focus:border-[#e8c36a] outline-none" placeholder="e.g. MALIX Gadgets" /></div>
          <div><label className="block text-xs text-zinc-500 mb-1">Business Email</label><input type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full bg-[#191919] border border-white/[.1] rounded-lg p-3 text-sm text-white focus:border-[#e8c36a] outline-none" placeholder="you@business.com" /></div>
          <div><label className="block text-xs text-zinc-500 mb-1">Phone Number</label><input type="tel" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full bg-[#191919] border border-white/[.1] rounded-lg p-3 text-sm text-white focus:border-[#e8c36a] outline-none" placeholder="+92 300 1234567" /></div>
          <div><label className="block text-xs text-zinc-500 mb-1">Store Description</label><textarea rows={3} required value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="w-full bg-[#191919] border border-white/[.1] rounded-lg p-3 text-sm text-white focus:border-[#e8c36a] outline-none" placeholder="What do you sell?"></textarea></div>
          <button type="submit" disabled={loading} className="w-full bg-[#e8c36a] text-black font-bold py-3 rounded-lg text-sm hover:brightness-110 transition mt-2 disabled:opacity-50">{loading ? "Submitting..." : "Apply as Seller"}</button>
        </form>
      </div>
    </div>
  );
}