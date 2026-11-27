"use client";
export default function EarningsPage() {
  return (
    <div className="min-h-screen bg-[#090909] px-4 py-7 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1200px]">
        <h1 className="text-2xl font-black mb-6">Total <span className="text-[#e8c36a]">Earnings</span></h1>
        <div className="bg-[#111] border border-white/[.08] rounded-2xl p-8 text-center">
          <p className="text-4xl font-bold text-[#e8c36a] mb-2">Rs. 0</p>
          <p className="text-zinc-500 text-sm">Your total earnings will appear here.</p>
        </div>
      </div>
    </div>
  );
}