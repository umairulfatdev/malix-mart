"use client";
export default function SellerOrderDetailsPage() {
  return (
    <div className="min-h-screen bg-[#090909] px-4 py-7 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1200px] bg-[#111] border border-white/[.08] rounded-2xl p-8">
        <h1 className="text-2xl font-black mb-6">Order <span className="text-[#e8c36a]">Details</span></h1>
        <div className="text-zinc-500 text-sm py-10 text-center">Select an order from the Orders page to view details.</div>
      </div>
    </div>
  );
}