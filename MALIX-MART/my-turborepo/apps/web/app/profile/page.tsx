"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('malix_user');
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('malix_user');
    window.location.href = '/login';
  };

  if (!user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#0a0a0a]">
        <div className="text-center">
          <p className="text-white mb-4">You are not logged in.</p>
          <Link href="/login" className="bg-[#f5c518] text-black px-6 py-2 rounded-lg font-bold">Login Now</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8 text-white">My Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Sidebar */}
        <div className="bg-[#121212] rounded-xl border border-[#1f1f1f] p-6 h-fit">
          <div className="flex items-center gap-4 mb-6 pb-6 border-b border-[#1f1f1f]">
            <div className="w-12 h-12 bg-[#f5c518] rounded-full flex items-center justify-center text-black font-bold text-xl">
              {user.name.charAt(0)}
            </div>
            <div>
              <p className="text-white font-bold">{user.name}</p>
              <p className="text-[#a1a1aa] text-xs">{user.email}</p>
            </div>
          </div>
          <nav className="space-y-2">
            <Link href="/profile" className="flex items-center gap-3 text-[#f5c518] bg-[#1f1f1f] p-3 rounded-lg text-sm font-medium">👤 My Profile</Link>
            <Link href="/orders" className="flex items-center gap-3 text-[#a1a1aa] hover:text-white hover:bg-[#1f1f1f] p-3 rounded-lg text-sm transition">📦 My Orders</Link>
            <button onClick={handleLogout} className="w-full flex items-center gap-3 text-red-500 hover:bg-[#1f1f1f] p-3 rounded-lg text-sm transition text-left">🚪 Logout</button>
          </nav>
        </div>

        {/* Main Content */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-[#121212] rounded-xl border border-[#1f1f1f] p-6">
            <h2 className="text-xl font-bold text-white mb-4">Account Details</h2>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-[#a1a1aa] block mb-1">Full Name</label>
                <input type="text" defaultValue={user.name} className="w-full bg-[#1f1f1f] p-3 rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-[#f5c518]" readOnly />
              </div>
              <div>
                <label className="text-sm text-[#a1a1aa] block mb-1">Email</label>
                <input type="email" defaultValue={user.email} className="w-full bg-[#1f1f1f] p-3 rounded-lg text-white focus:outline-none" readOnly />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}