import Link from "next/link";

export default function HelpCenterPage() {
  return (
    <div className="min-h-screen bg-[#090909] px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1000px]">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black text-white">Help <span className="text-[#e8c36a]">Center</span></h1>
          <p className="mt-2 text-zinc-400">How can we help you today?</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: "📦", title: "Order Help", desc: "Track or manage your orders", href: "/track-order" },
            { icon: "🔄", title: "Returns & Refunds", desc: "Return or exchange items", href: "/return-policy" },
            { icon: "💳", title: "Payments", desc: "Payment methods and issues", href: "/faq" },
            { icon: "👤", title: "Account Help", desc: "Manage your account settings", href: "/account" },
            { icon: "💬", title: "Contact Support", desc: "Talk to our support team", href: "/contact" },
            { icon: "❓", title: "FAQs", desc: "Browse common questions", href: "/faq" },
          ].map((item, i) => (
            <Link key={i} href={item.href} className="bg-[#111] border border-white/[.08] rounded-2xl p-6 hover:border-[#e8c36a] transition group text-center">
              <div className="text-4xl mb-3 group-hover:scale-110 transition">{item.icon}</div>
              <h3 className="font-bold text-white mb-1">{item.title}</h3>
              <p className="text-xs text-zinc-500">{item.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}