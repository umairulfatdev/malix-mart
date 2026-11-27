"use client";
import Link from "next/link";
import { useState } from "react";

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState("");
  const [trackingResult, setTrackingResult] = useState<any>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setTrackingResult(null);

    setTimeout(() => {
      if (orderId.trim().toLowerCase() === "12345" || orderId.trim().length > 5) {
        setTrackingResult({
          id: orderId,
          status: "Shipped",
          estimatedDelivery: "25 Nov 2026",
          steps: [
            { title: "Order Placed", date: "20 Nov 2026", completed: true },
            { title: "Processing", date: "21 Nov 2026", completed: true },
            { title: "Shipped", date: "22 Nov 2026", completed: true },
            { title: "Out for Delivery", date: "Pending", completed: false },
            { title: "Delivered", date: "Pending", completed: false },
          ]
        });
      } else {
        setError("Order not found. Please check your Order ID (Try '12345').");
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#090909] px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[800px]">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl text-white">Track Your <span className="text-[#e8c36a]">Order</span></h1>
          <p className="mt-3 text-sm text-zinc-400">Enter your order ID below to check the current status of your delivery.</p>
        </div>

        <div className="mb-8 rounded-2xl border border-white/[.08] bg-[#111] p-6 sm:p-8">
          <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-3">
            <input type="text" value={orderId} onChange={(e) => setOrderId(e.target.value)} placeholder="Enter Order ID (e.g. 12345)" className="flex-1 rounded-lg border border-white/[.1] bg-[#191919] p-3 text-sm text-white placeholder-zinc-500 focus:border-[#e8c36a] focus:outline-none" required />
            <button type="submit" disabled={loading} className="rounded-lg bg-[#e8c36a] px-8 py-3 text-sm font-bold text-black transition hover:brightness-110 disabled:opacity-50">{loading ? "Tracking..." : "Track Order"}</button>
          </form>
          {error && <p className="mt-3 text-sm text-red-500">{error}</p>}
          <p className="mt-4 text-xs text-zinc-500">Note: For testing, enter any ID above 5 characters (e.g. 12345).</p>
        </div>

        {trackingResult && (
          <div className="rounded-2xl border border-white/[.08] bg-[#111] p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-white/[.08] pb-6 mb-6 gap-4">
              <div><p className="text-xs text-zinc-500 uppercase tracking-wider">Order ID</p><p className="text-lg font-bold text-white mt-1">#{trackingResult.id}</p></div>
              <div className="text-left sm:text-right"><p className="text-xs text-zinc-500 uppercase tracking-wider">Estimated Delivery</p><p className="text-sm font-bold text-[#e8c36a] mt-1">{trackingResult.estimatedDelivery}</p></div>
              <div className="bg-[#e8c36a]/10 border border-[#e8c36a]/30 rounded-full px-4 py-1.5"><p className="text-xs font-bold text-[#e8c36a]">{trackingResult.status}</p></div>
            </div>

            <div className="relative pl-6 space-y-8 before:absolute before:inset-0 before:ml-8 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-[#e8c36a] before:to-white/[.05]">
              {trackingResult.steps.map((step: any, idx: number) => (
                <div key={idx} className="relative flex items-start gap-4">
                  <div className={`absolute -left-6 mt-1.5 flex h-4 w-4 items-center justify-center rounded-full ring-4 ring-[#111] ${step.completed ? 'bg-[#e8c36a]' : 'bg-zinc-700'}`}>
                    {step.completed && <span className="text-[8px] text-black">✓</span>}
                  </div>
                  <div className="ml-4"><h3 className={`text-sm font-bold ${step.completed ? 'text-white' : 'text-zinc-500'}`}>{step.title}</h3><p className="text-xs text-zinc-500 mt-1">{step.date}</p></div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}