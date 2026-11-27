export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#090909] px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[800px] bg-[#111] border border-white/[.08] rounded-2xl p-8 sm:p-12">
        <h1 className="text-3xl font-black text-white mb-8">Terms & <span className="text-[#e8c36a]">Conditions</span></h1>
        <div className="space-y-6 text-sm text-zinc-400 leading-relaxed">
          <p>By using MALIX MART, you agree to the following terms.</p>
          <h2 className="text-lg font-bold text-white pt-4">Use of Website</h2>
          <p>You agree to use the website for lawful purposes only and not to violate any laws.</p>
          <h2 className="text-lg font-bold text-white pt-4">Account Responsibility</h2>
          <p>You are responsible for maintaining the confidentiality of your account credentials.</p>
          <h2 className="text-lg font-bold text-white pt-4">Pricing & Availability</h2>
          <p>Prices are subject to change without notice. We reserve the right to limit quantities.</p>
        </div>
      </div>
    </div>
  );
}