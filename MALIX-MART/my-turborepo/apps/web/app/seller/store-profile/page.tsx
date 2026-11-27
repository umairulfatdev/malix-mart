"use client";
export default function StoreProfilePage() {
  return (
    <div className="min-h-screen bg-[#090909] px-4 py-7 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1000px] bg-[#111] border border-white/[.08] rounded-2xl p-6 sm:p-8">
        <h1 className="text-2xl font-black mb-6">Store <span className="text-[#e8c36a]">Profile</span></h1>
        <form className="space-y-5">
          <div><label className="block text-xs text-zinc-500 mb-1">Store Name</label><input type="text" className="w-full bg-[#191919] border border-white/[.1] rounded-lg p-3 text-sm focus:border-[#e8c36a] outline-none" placeholder="Enter store name" /></div>
          <div><label className="block text-xs text-zinc-500 mb-1">Store Description</label><textarea rows={4} className="w-full bg-[#191919] border border-white/[.1] rounded-lg p-3 text-sm focus:border-[#e8c36a] outline-none" placeholder="Tell customers about your store..."></textarea></div>
          <div><label className="block text-xs text-zinc-500 mb-1">Store Logo URL</label><input type="text" className="w-full bg-[#191919] border border-white/[.1] rounded-lg p-3 text-sm focus:border-[#e8c36a] outline-none" placeholder="https://..." /></div>
          <button type="button" className="bg-[#e8c36a] text-black font-bold px-8 py-3 rounded-lg text-sm hover:brightness-110 transition">Save Profile</button>
        </form>
      </div>
    </div>
  );
}