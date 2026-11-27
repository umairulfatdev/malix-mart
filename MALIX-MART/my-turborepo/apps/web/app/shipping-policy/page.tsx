export default function ShippingPolicyPage() {
  return (
    <div className="min-h-screen bg-[#090909] px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[800px] bg-[#111] border border-white/[.08] rounded-2xl p-8 sm:p-12">
        <h1 className="text-3xl font-black text-white mb-8">Shipping <span className="text-[#e8c36a]">Policy</span></h1>
        <div className="space-y-6 text-sm text-zinc-400 leading-relaxed">
          <p>At MALIX MART, we strive to deliver your orders quickly and safely across Pakistan.</p>
          <h2 className="text-lg font-bold text-white pt-4">Delivery Time</h2>
          <p>Standard delivery takes 2-5 working days depending on your location. Remote areas may take up to 7 days.</p>
          <h2 className="text-lg font-bold text-white pt-4">Shipping Charges</h2>
          <p>We offer Free Shipping on all orders over Rs. 999. For orders below this amount, a flat delivery fee applies.</p>
          <h2 className="text-lg font-bold text-white pt-4">Order Tracking</h2>
          <p>Once your order is shipped, you will receive a tracking number to monitor your delivery status.</p>
        </div>
      </div>
    </div>
  );
}