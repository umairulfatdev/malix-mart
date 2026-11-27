"use client";
export default function SellerSupportPage() {
  return (
    <div className="min-h-screen bg-[#090909] px-4 py-7 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[800px] bg-[#111] border border-white/[.08] rounded-2xl p-6">
        <h1 className="text-2xl font-black mb-6">Contact <span className="text-[#e8c36a]">Support</span></h1>
        <form className="space-y-4">
          <div><label className="block text-xs text-zinc-500 mb-1">Subject</label><input type="text" className="w-full bg-[#191919] border border-white/[.1] rounded-lg p-3 text-sm focus:border-[#e8c36a] outline-none" /></div>
          <div><label className="block text-xs text-zinc-500 mb-1">Message</label><textarea rows={4} className="w-full bg-[#191919] border border-white/[.1] rounded-lg p-3 text-sm focus:border-[#e8c36a] outline-none"></textarea></div>
          <button type="button" className="bg-[#e8c36a] text-black font-bold px-6 py-3 rounded-lg text-sm hover:brightness-110">Submit Ticket</button>
        </form>
      </div>
    </div>
  );
}