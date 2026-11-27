"use client";
import Link from "next/link";

export default function SellerDashboardPage() {
  return (
    <div className="min-h-screen bg-[#090909] px-4 py-7 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-8 border-b border-white/[.08] pb-6">
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl text-white">Seller <span className="text-[#e8c36a]">Dashboard</span></h1>
          <p className="mt-2 text-sm text-zinc-400">Welcome back to your store overview.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-[#111] border border-white/[.08] rounded-2xl p-6"><p className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Total Sales</p><p className="text-3xl font-black text-[#e8c36a]">Rs. 0</p></div>
          <div className="bg-[#111] border border-white/[.08] rounded-2xl p-6"><p className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Total Orders</p><p className="text-3xl font-black text-white">0</p></div>
          <div className="bg-[#111] border border-white/[.08] rounded-2xl p-6"><p className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Total Products</p><p className="text-3xl font-black text-white">0</p></div>
          <div className="bg-[#111] border border-white/[.08] rounded-2xl p-6"><p className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Pending Payouts</p><p className="text-3xl font-black text-white">Rs. 0</p></div>
        </div>

        {/* Quick Links */}
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { title: "Add Product", href: "/seller/add-product", icon: "➕" },
            { title: "View Orders", href: "/seller/orders", icon: "🛒" },
            { title: "Manage Products", href: "/seller/products", icon: "📦" },
            { title: "View Earnings", href: "/seller/earnings", icon: "💰" },
          ].map((item, i) => (
            <Link key={i} href={item.href} className="bg-[#111] border border-white/[.08] rounded-2xl p-6 text-center hover:border-[#e8c36a] transition group block">
              <div className="text-4xl mb-3 group-hover:scale-110 transition">{item.icon}</div>
              <h3 className="text-sm font-bold text-white">{item.title}</h3>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}