"use client";
export default function SalesAnalyticsPage() {
  return (
    <div className="min-h-screen bg-[#090909] px-4 py-7 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1200px]">
        <h1 className="text-2xl font-black mb-6">Sales <span className="text-[#e8c36a]">Analytics</span></h1>
        <div className="bg-[#111] border border-white/[.08] rounded-2xl p-6">
          <div className="h-64 bg-[#191919] rounded-xl flex items-center justify-center border border-white/[.05]">
            <span className="text-zinc-600">Chart area (Coming Soon)</span>
          </div>
        </div>
      </div>
    </div>
  );
}