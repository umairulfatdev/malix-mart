"use client";
import { useState } from "react";

export default function PayoutRequestsPage() {
  const [amount, setAmount] = useState("");
  return (
    <div className="min-h-screen bg-[#090909] px-4 py-7 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[800px]">
        <h1 className="text-2xl font-black mb-6">Payout <span className="text-[#e8c36a]">Requests</span></h1>
        <div className="bg-[#111] border border-white/[.08] rounded-2xl p-6">
          <form className="space-y-4">
             <div><label className="block text-xs text-zinc-500 mb-1">Withdrawal Amount (Rs)</label><input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full bg-[#191919] border border-white/[.1] rounded-lg p-3 text-sm focus:border-[#e8c36a] outline-none" placeholder="e.g. 5000" /></div>
             <button type="button" className="bg-[#e8c36a] text-black font-bold px-6 py-3 rounded-lg text-sm hover:brightness-110">Request Withdrawal</button>
          </form>
        </div>
      </div>
    </div>
  );
}