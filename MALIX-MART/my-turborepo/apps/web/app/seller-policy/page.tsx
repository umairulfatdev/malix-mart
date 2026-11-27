export default function SellerPolicyPage() {
  return (
    <div className="min-h-screen bg-[#090909] px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[800px] bg-[#111] border border-white/[.08] rounded-2xl p-8 sm:p-12">
        <h1 className="text-3xl font-black text-white mb-8">Seller <span className="text-[#e8c36a]">Policy</span></h1>
        <div className="space-y-6 text-sm text-zinc-400 leading-relaxed">
          <p>Rules and guidelines for sellers on MALIX MART.</p>
          <h2 className="text-lg font-bold text-white pt-4">Product Listings</h2>
          <p>All listings must be accurate and comply with our guidelines. Counterfeit products are strictly prohibited.</p>
          <h2 className="text-lg font-bold text-white pt-4">Order Fulfillment</h2>
          <p>Sellers must ship orders within 2 business days of receiving them.</p>
          <h2 className="text-lg font-bold text-white pt-4">Commission</h2>
          <p>MALIX MART charges a commission on each sale, which is deducted automatically.</p>
        </div>
      </div>
    </div>
  );
}