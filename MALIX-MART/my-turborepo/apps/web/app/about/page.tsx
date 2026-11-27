import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#090909] px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1000px]">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black text-white">About <span className="text-[#e8c36a]">MALIX MART</span></h1>
          <p className="mt-4 text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Your one-stop online shopping destination. We bring you premium products at unbeatable prices with a seamless shopping experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { icon: "🛡️", title: "Secure Shopping", desc: "100% secure payment methods and buyer protection." },
            { icon: "🚚", title: "Fast Delivery", desc: "Quick and reliable delivery across Pakistan." },
            { icon: "⭐", title: "Premium Quality", desc: "Only the best products from trusted sellers." },
          ].map((item, i) => (
            <div key={i} className="bg-[#111] border border-white/[.08] rounded-2xl p-8 text-center">
              <div className="text-5xl mb-4">{item.icon}</div>
              <h3 className="text-lg font-bold text-[#e8c36a] mb-2">{item.title}</h3>
              <p className="text-sm text-zinc-400">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/" className="inline-block bg-[#e8c36a] text-black font-bold px-8 py-3 rounded-lg text-sm hover:brightness-110 transition">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}