"use client";
import Link from "next/link";
import { useState } from "react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("Password reset link sent to your email (Demo).");
  };

  return (
    <div className="min-h-screen bg-[#090909] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-[#111] border border-white/[.08] rounded-2xl p-8 relative overflow-hidden">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-black text-white">Forgot <span className="text-[#e8c36a]">Password?</span></h1>
          <p className="text-sm text-zinc-400 mt-2">Enter your email to receive reset link</p>
        </div>

        {message && <div className="bg-green-500/10 border border-green-500/20 text-green-500 text-sm p-3 rounded-lg mb-6 text-center">{message}</div>}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs text-zinc-500 mb-1">Email Address</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-[#191919] border border-white/[.1] rounded-lg p-3 text-sm text-white focus:border-[#e8c36a] outline-none" placeholder="you@example.com" />
          </div>
          <button type="submit" className="w-full bg-[#e8c36a] text-black font-bold py-3 rounded-lg text-sm hover:brightness-110 transition">
            Send Reset Link
          </button>
        </form>

        <p className="text-center text-sm text-zinc-500 mt-6">
          Remembered it? <Link href="/login" className="text-[#e8c36a] font-semibold hover:underline">Back to Login</Link>
        </p>
      </div>
    </div>
  );
}