"use client";
import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-extrabold text-[#f5c518] mb-8 text-center">Contact Us</h1>
        <p className="text-center text-[#a1a1aa] mb-12">We'd love to hear from you.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="bg-[#121212] p-8 rounded-2xl border border-[#1f1f1f]">
            <h2 className="text-2xl font-bold mb-6 text-white">Get in Touch</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <span className="text-2xl text-[#f5c518]">📞</span>
                <div>
                  <h4 className="font-bold text-white">Phone</h4>
                  <p className="text-[#a1a1aa]">+92 300 1234567</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-2xl text-[#f5c518]">✉️</span>
                <div>
                  <h4 className="font-bold text-white">Email</h4>
                  <p className="text-[#a1a1aa]">support@malixmart.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-2xl text-[#f5c518]">📍</span>
                <div>
                  <h4 className="font-bold text-white">Address</h4>
                  <p className="text-[#a1a1aa]">123 Business Avenue, Lahore, Pakistan</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-[#121212] p-8 rounded-2xl border border-[#1f1f1f]">
            <h2 className="text-2xl font-bold mb-6 text-white">Send a Message</h2>
            {submitted && <p className="text-green-500 mb-4">Message sent successfully!</p>}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input 
                  type="text" placeholder="Your Name" required
                  value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-[#1f1f1f] text-white p-3 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#f5c518]"
                />
              </div>
              <div>
                <input 
                  type="email" placeholder="Your Email" required
                  value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-[#1f1f1f] text-white p-3 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#f5c518]"
                />
              </div>
              <div>
                <textarea 
                  placeholder="Your Message" required rows={4}
                  value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-[#1f1f1f] text-white p-3 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#f5c518]"
                />
              </div>
              <button type="submit" className="w-full bg-[#f5c518] text-black font-bold py-3 rounded-lg hover:bg-[#d4a911] transition">
                Send Message →
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}