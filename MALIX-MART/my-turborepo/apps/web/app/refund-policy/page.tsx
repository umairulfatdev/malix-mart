export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-[#090909] px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[800px] bg-[#111] border border-white/[.08] rounded-2xl p-8 sm:p-12">
        <h1 className="text-3xl font-black text-white mb-8">Refund <span className="text-[#e8c36a]">Policy</span></h1>
        <div className="space-y-6 text-sm text-zinc-400 leading-relaxed">
          <p>Our refund process is simple and transparent.</p>
          <h2 className="text-lg font-bold text-white pt-4">Refund Timeline</h2>
          <p>Once a return is approved, refunds are processed within 5-7 business days to your original payment method.</p>
          <h2 className="text-lg font-bold text-white pt-4">Cash on Delivery (COD) Refunds</h2>
          <p>For COD orders, refunds are issued via bank transfer or mobile wallet (JazzCash/EasyPaisa).</p>
        </div>
      </div>
    </div>
  );
}