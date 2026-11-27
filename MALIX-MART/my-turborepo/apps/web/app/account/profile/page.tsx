"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function EditProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [message, setMessage] = useState({ text: "", type: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem('malix_user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      setFormData({ 
        name: parsedUser.name || "", 
        email: parsedUser.email || "", 
        phone: parsedUser.phone || "" 
      });
    } else {
      router.push('/login');
    }
  }, [router]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: "", type: "" });

    try {
      const res = await fetch('/api/auth/update-profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, ...formData }),
      });
      const data = await res.json();

      if (res.ok) {
        setMessage({ text: "Profile updated successfully!", type: "success" });
        const updatedUser = { ...user, ...formData };
        localStorage.setItem('malix_user', JSON.stringify(updatedUser));
        setUser(updatedUser);
      } else {
        setMessage({ text: data.error || "Update failed", type: "error" });
      }
    } catch (err) {
      setMessage({ text: "Something went wrong.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  if (!user) return <div className="min-h-screen bg-[#090909] flex items-center justify-center text-white">Loading...</div>;

  return (
    <div className="min-h-screen bg-[#090909] px-4 py-7 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1000px]">
        
        {/* HEADER */}
        <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/[.08] pb-6">
          <div>
            <h1 className="text-3xl font-black tracking-tight sm:text-4xl text-white">
              Edit <span className="text-[#e8c36a]">Profile</span>
            </h1>
            <p className="mt-2 text-sm text-zinc-400">Update your personal information.</p>
          </div>
          <Link href="/account" className="text-sm text-zinc-400 hover:text-[#e8c36a] transition border border-white/[.1] px-4 py-2 rounded-lg">
            ← Back to Account
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-6">
          
          {/* LEFT SIDEBAR - QUICK LINKS */}
          <div className="bg-[#111] border border-white/[.08] rounded-2xl p-6 h-max">
            <div className="flex flex-col items-center border-b border-white/[.08] pb-6 mb-4">
              <div className="w-20 h-20 rounded-full bg-[#e8c36a]/20 flex items-center justify-center text-3xl font-bold text-[#e8c36a] mb-3">
                {user.name?.charAt(0).toUpperCase()}
              </div>
              <h3 className="font-bold text-white">{user.name}</h3>
              <p className="text-xs text-zinc-500">{user.email}</p>
            </div>
            <nav className="space-y-1">
              <Link href="/account" className="flex items-center gap-3 px-4 py-2.5 text-sm text-zinc-400 hover:bg-white/[.03] hover:text-[#e8c36a] transition rounded-lg">
                <span>⊞</span> Dashboard
              </Link>
              <Link href="/account/profile" className="flex items-center gap-3 px-4 py-2.5 text-sm bg-[#e8c36a] text-black font-bold rounded-lg">
                <span>👤</span> Edit Profile
              </Link>
              <Link href="/orders" className="flex items-center gap-3 px-4 py-2.5 text-sm text-zinc-400 hover:bg-white/[.03] hover:text-[#e8c36a] transition rounded-lg">
                <span>📦</span> My Orders
              </Link>
              <Link href="/wishlist" className="flex items-center gap-3 px-4 py-2.5 text-sm text-zinc-400 hover:bg-white/[.03] hover:text-[#e8c36a] transition rounded-lg">
                <span>♡</span> Wishlist
              </Link>
            </nav>
          </div>

          {/* RIGHT SIDE - FORM */}
          <div className="bg-[#111] border border-white/[.08] rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-bold text-white mb-6">Personal Information</h2>
            
            {message.text && (
              <div className={`p-3 rounded-lg mb-6 text-sm ${message.type === 'success' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}>
                {message.text}
              </div>
            )}

            <form onSubmit={handleUpdate} className="space-y-5">
              <div>
                <label className="block text-xs text-zinc-500 mb-1">Full Name</label>
                <input 
                  type="text" 
                  value={formData.name} 
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
                  className="w-full bg-[#191919] border border-white/[.1] rounded-lg p-3 text-sm text-white focus:border-[#e8c36a] outline-none" 
                  required
                />
              </div>

              <div>
                <label className="block text-xs text-zinc-500 mb-1">Email Address</label>
                <input 
                  type="email" 
                  value={formData.email} 
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })} 
                  className="w-full bg-[#191919] border border-white/[.1] rounded-lg p-3 text-sm text-white focus:border-[#e8c36a] outline-none" 
                  required
                />
              </div>

              <div>
                <label className="block text-xs text-zinc-500 mb-1">Phone Number</label>
                <input 
                  type="tel" 
                  value={formData.phone} 
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })} 
                  className="w-full bg-[#191919] border border-white/[.1] rounded-lg p-3 text-sm text-white focus:border-[#e8c36a] outline-none" 
                  placeholder="e.g. +92 300 1234567"
                />
              </div>

              <div className="pt-4">
                <button 
                  type="submit" 
                  disabled={loading} 
                  className="bg-[#e8c36a] text-black font-bold px-8 py-3 rounded-lg text-sm hover:brightness-110 transition disabled:opacity-50"
                >
                  {loading ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}