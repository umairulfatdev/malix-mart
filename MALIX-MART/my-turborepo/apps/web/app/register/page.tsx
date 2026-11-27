"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (res.ok) {
        router.push('/login');
      } else {
        setError(data.error || "Registration failed");
      }
    } catch (err) {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#090909] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-[#111] border border-white/[.08] rounded-2xl p-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#e8c36a] to-transparent"></div>
        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black text-white">Create <span className="text-[#e8c36a]">Account</span></h1>
          <p className="text-sm text-zinc-400 mt-2">Join MALIX MART today</p>
        </div>

        {error && <div className="bg-red-500/10 border border-red-500/20 text-red-500 text-sm p-3 rounded-lg mb-6 text-center">{error}</div>}

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-xs text-zinc-500 mb-1">Full Name</label>
            <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-[#191919] border border-white/[.1] rounded-lg p-3 text-sm text-white focus:border-[#e8c36a] outline-none" placeholder="John Doe" />
          </div>
          <div>
            <label className="block text-xs text-zinc-500 mb-1">Email Address</label>
            <input type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full bg-[#191919] border border-white/[.1] rounded-lg p-3 text-sm text-white focus:border-[#e8c36a] outline-none" placeholder="you@example.com" />
          </div>
          <div>
            <label className="block text-xs text-zinc-500 mb-1">Phone Number</label>
            <input type="tel" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full bg-[#191919] border border-white/[.1] rounded-lg p-3 text-sm text-white focus:border-[#e8c36a] outline-none" placeholder="+92 300 1234567" />
          </div>
          <div>
            <label className="block text-xs text-zinc-500 mb-1">Password</label>
            <input type="password" required value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} className="w-full bg-[#191919] border border-white/[.1] rounded-lg p-3 text-sm text-white focus:border-[#e8c36a] outline-none" placeholder="••••••••" />
          </div>
          <button type="submit" disabled={loading} className="w-full bg-[#e8c36a] text-black font-bold py-3 rounded-lg text-sm hover:brightness-110 transition mt-2 disabled:opacity-50">
            {loading ? "Creating..." : "Create Account"}
          </button>
        </form>

        <p className="text-center text-sm text-zinc-500 mt-6">
          Already have an account? <Link href="/login" className="text-[#e8c36a] font-semibold hover:underline">Sign In</Link>
        </p>
      </div>
    </div>
  );
}