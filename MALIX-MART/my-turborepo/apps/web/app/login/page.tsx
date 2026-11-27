"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: identifier, password }),
      });
      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('malix_user', JSON.stringify(data.user));
        router.push('/');
        router.refresh();
      } else {
        setError(data.error || "Invalid credentials");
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
          <h1 className="text-3xl font-black text-white">Welcome <span className="text-[#e8c36a]">Back</span></h1>
          <p className="text-sm text-zinc-400 mt-2">Sign in to continue shopping</p>
        </div>

        {error && <div className="bg-red-500/10 border border-red-500/20 text-red-500 text-sm p-3 rounded-lg mb-6 text-center">{error}</div>}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-xs text-zinc-500 mb-1">Email or Phone</label>
            <input 
              type="text" required
              value={identifier} onChange={(e) => setIdentifier(e.target.value)}
              placeholder="Enter email or phone" 
              className="w-full bg-[#191919] border border-white/[.1] rounded-lg p-3 text-sm text-white focus:border-[#e8c36a] outline-none" 
            />
          </div>
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-xs text-zinc-500">Password</label>
              <Link href="/forgot-password" className="text-xs text-[#e8c36a] hover:underline">Forgot?</Link>
            </div>
            <input 
              type="password" required
              value={password} onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" 
              className="w-full bg-[#191919] border border-white/[.1] rounded-lg p-3 text-sm text-white focus:border-[#e8c36a] outline-none" 
            />
          </div>
          <button type="submit" disabled={loading} className="w-full bg-[#e8c36a] text-black font-bold py-3 rounded-lg text-sm hover:brightness-110 transition disabled:opacity-50">
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="text-center text-sm text-zinc-500 mt-6">
          Don't have an account? <Link href="/register" className="text-[#e8c36a] font-semibold hover:underline">Create one</Link>
        </p>
      </div>
    </div>
  );
}