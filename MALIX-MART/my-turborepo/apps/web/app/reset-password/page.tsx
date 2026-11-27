"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }
    setMessage("Password reset successfully! (Demo)");
    setTimeout(() => router.push('/login'), 1500);
  };

  return (
    <div className="min-h-screen bg-[#090909] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-[#111] border border-white/[.08] rounded-2xl p-8 relative overflow-hidden">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-black text-white">Set New <span className="text-[#e8c36a]">Password</span></h1>
          <p className="text-sm text-zinc-400 mt-2">Choose a strong password</p>
        </div>

        {message && <div className={`p-3 rounded-lg mb-6 text-sm text-center ${message.includes('success') ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>{message}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs text-zinc-500 mb-1">New Password</label>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-[#191919] border border-white/[.1] rounded-lg p-3 text-sm text-white focus:border-[#e8c36a] outline-none" placeholder="••••••••" />
          </div>
          <div>
            <label className="block text-xs text-zinc-500 mb-1">Confirm Password</label>
            <input type="password" required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="w-full bg-[#191919] border border-white/[.1] rounded-lg p-3 text-sm text-white focus:border-[#e8c36a] outline-none" placeholder="••••••••" />
          </div>
          <button type="submit" className="w-full bg-[#e8c36a] text-black font-bold py-3 rounded-lg text-sm hover:brightness-110 transition mt-2">
            Reset Password
          </button>
        </form>
      </div>
    </div>
  );
}