import Link from "next/link";

export default function SelectAccountTypePage() {
  return (
    <div className="min-h-screen bg-[#090909] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl text-center">
        <h1 className="text-3xl font-black text-white mb-2">Join <span className="text-[#e8c36a]">MALIX MART</span></h1>
        <p className="text-sm text-zinc-400 mb-10">Choose how you want to use the platform</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link href="/register" className="bg-[#111] border border-white/[.08] rounded-2xl p-8 hover:border-[#e8c36a] transition group">
            <div className="text-5xl mb-4 group-hover:scale-110 transition">🛍️</div>
            <h2 className="text-xl font-bold text-white mb-2">I'm a Customer</h2>
            <p className="text-sm text-zinc-400">Shop from thousands of products with exclusive deals.</p>
          </Link>

          <Link href="/seller-register" className="bg-[#111] border border-white/[.08] rounded-2xl p-8 hover:border-[#e8c36a] transition group">
            <div className="text-5xl mb-4 group-hover:scale-110 transition">🏪</div>
            <h2 className="text-xl font-bold text-white mb-2">I'm a Seller</h2>
            <p className="text-sm text-zinc-400">Start your own store and reach millions of customers.</p>
          </Link>
        </div>
      </div>
    </div>
  );
}