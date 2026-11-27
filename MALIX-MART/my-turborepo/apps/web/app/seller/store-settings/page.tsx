"use client";
export default function StoreSettingsPage() {
  return (
    <div className="min-h-screen bg-[#090909] px-4 py-7 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1000px] bg-[#111] border border-white/[.08] rounded-2xl p-6 sm:p-8">
        <h1 className="text-2xl font-black mb-6">Store <span className="text-[#e8c36a]">Settings</span></h1>
        <div className="space-y-6">
          <div className="border-b border-white/[.08] pb-6">
             <h2 className="text-lg font-bold text-white mb-4">General Settings</h2>
             <div className="space-y-4">
               <div><label className="block text-xs text-zinc-500 mb-1">Contact Email</label><input type="email" className="w-full bg-[#191919] border border-white/[.1] rounded-lg p-3 text-sm focus:border-[#e8c36a] outline-none" /></div>
               <div><label className="block text-xs text-zinc-500 mb-1">Contact Phone</label><input type="tel" className="w-full bg-[#191919] border border-white/[.1] rounded-lg p-3 text-sm focus:border-[#e8c36a] outline-none" /></div>
             </div>
          </div>
          <div>
             <h2 className="text-lg font-bold text-white mb-4">Shipping Preferences</h2>
             <div className="flex items-center gap-3 mb-4">
               <input type="checkbox" id="free-shipping" className="accent-[#e8c36a] w-4 h-4" />
               <label htmlFor="free-shipping" className="text-sm text-zinc-300">Offer Free Shipping on all orders</label>
             </div>
          </div>
          <button type="button" className="bg-[#e8c36a] text-black font-bold px-8 py-3 rounded-lg text-sm hover:brightness-110 transition">Save Settings</button>
        </div>
      </div>
    </div>
  );
}