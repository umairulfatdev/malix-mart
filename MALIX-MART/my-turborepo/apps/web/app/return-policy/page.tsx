export default function ReturnPolicyPage() {
  return (
    <div className="min-h-screen bg-[#090909] px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[800px] bg-[#111] border border-white/[.08] rounded-2xl p-8 sm:p-12">
        <h1 className="text-3xl font-black text-white mb-8">Return <span className="text-[#e8c36a]">Policy</span></h1>
        <div className="space-y-6 text-sm text-zinc-400 leading-relaxed">
          <p>We want you to be completely satisfied with your purchase. If not, we're here to help.</p>
          <h2 className="text-lg font-bold text-white pt-4">Return Window</h2>
          <p>You can return products within 7 days of receiving your order for a refund or exchange.</p>
          <h2 className="text-lg font-bold text-white pt-4">Condition of Items</h2>
          <p>Products must be unused, in their original packaging, and with all tags intact.</p>
          <h2 className="text-lg font-bold text-white pt-4">Non-Returnable Items</h2>
          <p>Certain items like personal care products, innerwear, and perishables cannot be returned.</p>
        </div>
      </div>
    </div>
  );
}