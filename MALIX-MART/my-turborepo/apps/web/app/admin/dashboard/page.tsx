"use client";
import Link from "next/link";
import { useState } from "react";

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState("overview");

  const menuItems = [
    { id: "overview", label: "Dashboard", icon: "📊" },
    { id: "customers", label: "Manage Customers", icon: "👥" },
    { id: "sellers", label: "Manage Sellers", icon: "🏪" },
    { id: "seller-approvals", label: "Seller Approvals", icon: "✅" },
    { id: "products", label: "Manage Products", icon: "📦" },
    { id: "product-approvals", label: "Product Approvals", icon: "🔍" },
    { id: "categories", label: "Manage Categories", icon: "🗂️" },
    { id: "brands", label: "Manage Brands", icon: "🏷️" },
    { id: "orders", label: "Manage Orders", icon: "🛒" },
    { id: "returns", label: "Manage Returns", icon: "🔄" },
    { id: "refunds", label: "Manage Refunds", icon: "💸" },
    { id: "payments", label: "Manage Payments", icon: "💳" },
    { id: "transactions", label: "Manage Transactions", icon: "🧾" },
    { id: "commission", label: "Commission Settings", icon: "📈" },
    { id: "payouts", label: "Manage Payouts", icon: "🏦" },
    { id: "coupons", label: "Coupons Management", icon: "🎟️" },
    { id: "flash-sales", label: "Flash Sales", icon: "⚡" },
    { id: "homepage", label: "Homepage Management", icon: "🖼️" },
    { id: "content", label: "Content Management", icon: "📝" },
    { id: "support", label: "Customer Support", icon: "🎧" },
    { id: "reviews", label: "Reviews Management", icon: "⭐" },
    { id: "reports", label: "Reports & Analytics", icon: "📉" },
    { id: "notifications", label: "Notification Management", icon: "🔔" },
    { id: "admin-users", label: "Admin Users", icon: "🧑‍💼" },
    { id: "roles", label: "Roles & Permissions", icon: "🔐" },
    { id: "settings", label: "System Settings", icon: "⚙️" },
    { id: "audit-logs", label: "Audit Logs", icon: "📜" },
  ];

  return (
    <div className="min-h-screen bg-[#090909] px-4 py-7 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-8 border-b border-white/[.08] pb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight sm:text-4xl text-white">Admin <span className="text-[#e8c36a]">Dashboard</span></h1>
            <p className="mt-2 text-sm text-zinc-400">Complete marketplace overview and control.</p>
          </div>
          <Link href="/" className="text-sm text-zinc-400 hover:text-[#e8c36a] transition border border-white/[.1] px-4 py-2 rounded-lg">← Back to Store</Link>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          <div className="w-full lg:w-64 flex-shrink-0">
            <nav className="bg-[#111] border border-white/[.08] rounded-2xl overflow-hidden max-h-[85vh] overflow-y-auto custom-scrollbar">
              {menuItems.map((item) => (
                <button key={item.id} onClick={() => setActiveTab(item.id)} className={`w-full flex items-center gap-3 px-5 py-3 text-sm transition border-b border-white/[.05] last:border-0 ${activeTab === item.id ? 'bg-[#e8c36a] text-black font-bold' : 'text-zinc-400 hover:bg-white/[.03] hover:text-[#e8c36a]'}`}>
                  <span className="text-lg">{item.icon}</span> {item.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="flex-1">
            <div className="bg-[#111] border border-white/[.08] rounded-2xl p-6 sm:p-8 min-h-[60vh]">
              {activeTab === "overview" && (
                <div>
                  <h2 className="text-xl font-bold text-white mb-6">Marketplace Overview</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    <div className="bg-[#191919] border border-white/[.08] rounded-xl p-5"><p className="text-xs text-zinc-500 mb-1 uppercase tracking-wider">Total Revenue</p><p className="text-2xl font-bold text-[#e8c36a]">Rs. 0</p></div>
                    <div className="bg-[#191919] border border-white/[.08] rounded-xl p-5"><p className="text-xs text-zinc-500 mb-1 uppercase tracking-wider">Total Orders</p><p className="text-2xl font-bold text-white">0</p></div>
                    <div className="bg-[#191919] border border-white/[.08] rounded-xl p-5"><p className="text-xs text-zinc-500 mb-1 uppercase tracking-wider">Total Customers</p><p className="text-2xl font-bold text-white">0</p></div>
                    <div className="bg-[#191919] border border-white/[.08] rounded-xl p-5"><p className="text-xs text-zinc-500 mb-1 uppercase tracking-wider">Total Sellers</p><p className="text-2xl font-bold text-white">0</p></div>
                  </div>
                  <h3 className="font-bold text-white mb-4">Quick Actions</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <button onClick={() => setActiveTab("products")} className="bg-[#191919] border border-white/[.08] rounded-xl p-4 text-center hover:border-[#e8c36a] transition"><div className="text-2xl mb-2">📦</div><p className="text-xs font-bold">Add Product</p></button>
                    <button onClick={() => setActiveTab("seller-approvals")} className="bg-[#191919] border border-white/[.08] rounded-xl p-4 text-center hover:border-[#e8c36a] transition"><div className="text-2xl mb-2">✅</div><p className="text-xs font-bold">Approve Sellers</p></button>
                    <button onClick={() => setActiveTab("orders")} className="bg-[#191919] border border-white/[.08] rounded-xl p-4 text-center hover:border-[#e8c36a] transition"><div className="text-2xl mb-2">🛒</div><p className="text-xs font-bold">View Orders</p></button>
                    <button onClick={() => setActiveTab("reports")} className="bg-[#191919] border border-white/[.08] rounded-xl p-4 text-center hover:border-[#e8c36a] transition"><div className="text-2xl mb-2">📉</div><p className="text-xs font-bold">View Reports</p></button>
                  </div>
                </div>
              )}

              {activeTab !== "overview" && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-white capitalize">{menuItems.find(m => m.id === activeTab)?.label}</h2>
                    <button className="bg-[#e8c36a] text-black font-bold px-4 py-2 rounded-lg text-xs hover:brightness-110">+ Add New</button>
                  </div>
                  <div className="mb-4">
                    <input type="text" placeholder="Search..." className="w-full max-w-sm bg-[#191919] border border-white/[.1] rounded-lg p-2 text-sm text-white focus:border-[#e8c36a] outline-none" />
                  </div>
                  <div className="border border-white/[.08] rounded-xl overflow-hidden">
                    <table className="w-full text-left text-sm text-zinc-400">
                      <thead className="bg-[#191919] border-b border-white/[.08]">
                        <tr>
                          <th className="px-4 py-3 font-medium">ID</th>
                          <th className="px-4 py-3 font-medium">Name / Details</th>
                          <th className="px-4 py-3 font-medium">Date</th>
                          <th className="px-4 py-3 font-medium">Status</th>
                          <th className="px-4 py-3 font-medium">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr><td colSpan={5} className="px-4 py-12 text-center text-zinc-600">No records found for this section.</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}