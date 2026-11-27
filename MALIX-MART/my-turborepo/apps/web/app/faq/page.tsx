"use client";
import { useState } from "react";

export default function FAQPage() {
  const faqs = [
    { q: "How do I place an order?", a: "Browse products, add them to your cart, and proceed to checkout." },
    { q: "What payment methods are accepted?", a: "We accept Cash on Delivery, Credit/Debit Cards, and JazzCash/EasyPaisa." },
    { q: "How long does delivery take?", a: "Delivery usually takes 2-5 working days across Pakistan." },
    { q: "Can I return a product?", a: "Yes, returns are accepted within 7 days of delivery as per our return policy." },
  ];

  return (
    <div className="min-h-screen bg-[#090909] px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[800px]">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black text-white">Frequently Asked <span className="text-[#e8c36a]">Questions</span></h1>
          <p className="mt-2 text-zinc-400">Find answers to common questions.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <FAQItem key={i} q={faq.q} a={faq.a} />
          ))}
        </div>
      </div>
    </div>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-[#111] border border-white/[.08] rounded-xl overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full flex justify-between items-center p-5 text-left text-white hover:bg-white/[.02] transition">
        <span className="font-semibold">{q}</span>
        <span className="text-[#e8c36a] text-xl">{open ? "−" : "+"}</span>
      </button>
      {open && <div className="px-5 pb-5 text-sm text-zinc-400 border-t border-white/[.05] pt-4">{a}</div>}
    </div>
  );
}