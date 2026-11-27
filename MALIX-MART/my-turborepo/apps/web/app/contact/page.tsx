"use client";
import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-[#090909] px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1000px]">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black text-white">Contact <span className="text-[#e8c36a]">Us</span></h1>
          <p className="mt-2 text-zinc-400">We'd love to hear from you.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="bg-[#111] border border-white/[.08] rounded-2xl p-8">
            <h2 className="text-xl font-bold text-white mb-6">Get in Touch</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <span className="text-2xl text-[#e8c36a]">📞</span>
                <div><h4 className="font-bold text-white">Phone</h4><p className="text-sm text-zinc-400">+92 300 1234567</p></div>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-2xl text-[#e8c36a]">✉️</span>
                <div><h4 className="font-bold text-white">Email</h4><p className="text-sm text-zinc-400">support@malixmart.com</p></div>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-2xl text-[#e8c36a]">📍</span>
                <div><h4 className="font-bold text-white">Address</h4><p className="text-sm text-zinc-400">123 Business Avenue, Lahore, Pakistan</p></div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-[#111] border border-white/[.08] rounded-2xl p-8">
            <h2 className="text-xl font-bold text-white mb-6">Send a Message</h2>
            {submitted && <p className="text-green-500 text-sm mb-4">Message sent successfully!</p>}
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
              <input type="text" placeholder="Your Name" required className="w-full bg-[#191919] border border-white/[.1] rounded-lg p-3 text-sm text-white focus:border-[#e8c36a] outline-none" />
              <input type="email" placeholder="Your Email" required className="w-full bg-[#191919] border border-white/[.1] rounded-lg p-3 text-sm text-white focus:border-[#e8c36a] outline-none" />
              <textarea placeholder="Your Message" required rows={4} className="w-full bg-[#191919] border border-white/[.1] rounded-lg p-3 text-sm text-white focus:border-[#e8c36a] outline-none"></textarea>
              <button type="submit" className="w-full bg-[#e8c36a] text-black font-bold py-3 rounded-lg text-sm hover:brightness-110 transition">Send Message →</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}