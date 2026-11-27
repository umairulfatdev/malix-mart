"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function OTPVerificationPage() {
  const router = useRouter();
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp === "123456") {
      setMessage("Verified successfully!");
      setTimeout(() => router.push('/login'), 1000);
    } else {
      setMessage("Invalid OTP. Try '123456' for demo.");
    }
  };

  return (
    <div className="min-h-screen bg-[#090909] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-[#111] border border-white/[.08] rounded-2xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-black text-white">Verify <span className="text-[#e8c36a]">OTP</span></h1>
          <p className="text-sm text-zinc-400 mt-2">Enter the code sent to your phone/email</p>
        </div>

        {message && <div className={`p-3 rounded-lg mb-6 text-sm text-center ${message.includes('success') ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>{message}</div>}

        <form onSubmit={handleSubmit} className="space-y-5">
          <input 
            type="text" required maxLength={6}
            value={otp} onChange={(e) => setOtp(e.target.value)}
            className="w-full text-center tracking-[1em] text-2xl bg-[#191919] border border-white/[.1] rounded-lg p-3 text-white focus:border-[#e8c36a] outline-none" 
            placeholder="------" 
          />
          <button type="submit" className="w-full bg-[#e8c36a] text-black font-bold py-3 rounded-lg text-sm hover:brightness-110 transition">
            Verify Code
          </button>
        </form>
      </div>
    </div>
  );
}
