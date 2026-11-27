export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#090909] px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[800px] bg-[#111] border border-white/[.08] rounded-2xl p-8 sm:p-12">
        <h1 className="text-3xl font-black text-white mb-8">Privacy <span className="text-[#e8c36a]">Policy</span></h1>
        <div className="space-y-6 text-sm text-zinc-400 leading-relaxed">
          <p>Your privacy is important to us. This policy outlines how we collect, use, and protect your data.</p>
          <h2 className="text-lg font-bold text-white pt-4">Information We Collect</h2>
          <p>We collect your name, email, phone number, and shipping address to process your orders.</p>
          <h2 className="text-lg font-bold text-white pt-4">Data Security</h2>
          <p>Your data is encrypted and stored securely. We do not share your information with third parties without consent.</p>
        </div>
      </div>
    </div>
  );
}