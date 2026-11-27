import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white py-16">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <h1 className="text-5xl font-extrabold text-[#f5c518] mb-6 tracking-wider">About Us</h1>
        <p className="text-xl text-[#a1a1aa] mb-12">
          MALIX MART is Pakistan's premium online shopping platform. We bring you the best products, unbeatable prices, and a seamless shopping experience.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-[#121212] p-8 rounded-2xl border border-[#1f1f1f]">
            <div className="text-5xl mb-4">🛡️</div>
            <h3 className="text-xl font-bold text-[#f5c518] mb-2">Secure Shopping</h3>
            <p className="text-[#a1a1aa] text-sm">100% secure payment methods and buyer protection.</p>
          </div>
          <div className="bg-[#121212] p-8 rounded-2xl border border-[#1f1f1f]">
            <div className="text-5xl mb-4">🚚</div>
            <h3 className="text-xl font-bold text-[#f5c518] mb-2">Fast Delivery</h3>
            <p className="text-[#a1a1aa] text-sm">Quick and reliable delivery across Pakistan.</p>
          </div>
          <div className="bg-[#121212] p-8 rounded-2xl border border-[#1f1f1f]">
            <div className="text-5xl mb-4">⭐</div>
            <h3 className="text-xl font-bold text-[#f5c518] mb-2">Premium Quality</h3>
            <p className="text-[#a1a1aa] text-sm">Only the best products from trusted sellers.</p>
          </div>
        </div>
        <Link href="/" className="inline-block bg-[#f5c518] text-black font-bold py-3 px-8 rounded-full hover:bg-[#d4a911] transition">
          Back to Home
        </Link>
      </div>
    </div>
  );
}