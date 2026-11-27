"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function AdminDashboard() {
  const [stats, setStats] = useState({ products: 0, orders: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Products ka count layein
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        setStats(prev => ({ ...prev, products: data.length }));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8 border-b border-[#1f1f1f] pb-6">
          <div>
            <h1 className="text-3xl font-bold text-[#f5c518]">Admin Dashboard</h1>
            <p className="text-[#a1a1aa] mt-1">Welcome back, Admin!</p>
          </div>
          <Link href="/" className="text-sm text-[#a1a1aa] hover:text-white transition bg-[#1f1f1f] px-4 py-2 rounded-lg">
            ← Back to Store
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="bg-[#121212] p-6 rounded-2xl border border-[#1f1f1f] flex items-center gap-4">
            <div className="w-14 h-14 bg-[#f5c518]/10 rounded-full flex items-center justify-center text-2xl text-[#f5c518]">📦</div>
            <div>
              <p className="text-[#a1a1aa] text-sm">Total Products</p>
              <h3 className="text-2xl font-bold">{loading ? "..." : stats.products}</h3>
            </div>
          </div>
          <div className="bg-[#121212] p-6 rounded-2xl border border-[#1f1f1f] flex items-center gap-4">
            <div className="w-14 h-14 bg-[#f5c518]/10 rounded-full flex items-center justify-center text-2xl text-[#f5c518]">🛒</div>
            <div>
              <p className="text-[#a1a1aa] text-sm">Total Orders</p>
              <h3 className="text-2xl font-bold">{loading ? "..." : stats.orders}</h3>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <Link href="/admin/add-product" className="bg-[#121212] p-8 rounded-2xl border border-[#1f1f1f] hover:border-[#f5c518] transition group text-center">
            <div className="text-4xl mb-4 group-hover:scale-110 transition">➕</div>
            <h3 className="text-lg font-bold mb-2">Add New Product</h3>
            <p className="text-[#a1a1aa] text-sm">Add a new item to the store</p>
          </Link>

          <Link href="/admin/products" className="bg-[#121212] p-8 rounded-2xl border border-[#1f1f1f] hover:border-[#f5c518] transition group text-center">
            <div className="text-4xl mb-4 group-hover:scale-110 transition">📋</div>
            <h3 className="text-lg font-bold mb-2">Manage Products</h3>
            <p className="text-[#a1a1aa] text-sm">View, edit or delete products</p>
          </Link>

          <Link href="/admin/orders" className="bg-[#121212] p-8 rounded-2xl border border-[#1f1f1f] hover:border-[#f5c518] transition group text-center">
            <div className="text-4xl mb-4 group-hover:scale-110 transition">🚚</div>
            <h3 className="text-lg font-bold mb-2">Manage Orders</h3>
            <p className="text-[#a1a1aa] text-sm">Update order statuses</p>
          </Link>

        </div>
      </div>
    </div>
  );
}