"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
        }),
      });
      
      const data = await res.json();

      if (res.ok) {
        setMessage("Account created successfully! Redirecting to login...");
        setTimeout(() => router.push('/login'), 1500);
      } else {
        setMessage(data.error || "Registration failed");
      }
    } catch (err) {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col lg:flex-row relative overflow-hidden">
      
      {/* Background Glow Effects */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#f5c518]/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-[#f5c518]/10 blur-[120px] rounded-full"></div>
      </div>

      {/* Left Side - Info & Image */}
      <div className="flex-1 flex flex-col justify-center p-8 lg:p-16 relative z-10">
        <Link href="/" className="inline-block mb-12">
          <img src="/logo.png" alt="MALIX" className="h-16 object-contain" />
        </Link>
        
        <h1 className="text-5xl font-extrabold mb-4 leading-tight">
          Create Your<br/><span className="text-[#f5c518]">Account</span>
        </h1>
        <p className="text-xl text-[#a1a1aa] mb-8">
          Join MALIX and enjoy<br/>the best shopping experience!
        </p>

        <ul className="space-y-4 text-[#a1a1aa] mb-12">
          <li className="flex items-center gap-3"><span className="text-[#f5c518]">🛍️</span> Exclusive Deals</li>
          <li className="flex items-center gap-3"><span className="text-[#f5c518]">💰</span> Special Discounts</li>
          <li className="flex items-center gap-3"><span className="text-[#f5c518]">⚡</span> Fast Delivery</li>
          <li className="flex items-center gap-3"><span className="text-[#f5c518]">🛡️</span> Secure Shopping</li>
        </ul>

        {/* Placeholder for the cart image */}
        <div className="relative w-full max-w-sm h-64 mt-auto hidden lg:block">
          <div className="absolute inset-0 bg-[#f5c518]/20 blur-[50px] rounded-full"></div>
          <img src="/logo.png" alt="Cart" className="w-full h-full object-contain relative z-10 drop-shadow-[0_0_30px_rgba(245,197,24,0.3)] opacity-50" />
        </div>
      </div>

      {/* Right Side - Sign Up Form */}
      <div className="w-full lg:w-[45%] flex items-center justify-center p-6 relative z-10">
        <div className="w-full max-w-lg bg-[#0a0a0a]/80 backdrop-blur-md p-8 rounded-3xl border border-[#f5c518]/30 shadow-[0_0_50px_rgba(245,197,24,0.1)]">
          
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-[#1f1f1f] rounded-full flex items-center justify-center mx-auto mb-4 border border-[#f5c518]/50">
               <span className="text-2xl text-[#f5c518] font-bold">M</span>
            </div>
            <h2 className="text-3xl font-bold">Sign <span className="text-[#f5c518]">Up</span></h2>
            <p className="text-[#a1a1aa] text-sm mt-2">Create your account to get started</p>
          </div>

          {message && (
            <div className={`p-3 rounded-lg mb-4 text-sm text-center ${message.includes('successful') ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
              {message}
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <span className="absolute left-4 top-3.5 text-[#a1a1aa]">👤</span>
                <input 
                  type="text" 
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="Full Name" 
                  className="w-full bg-[#1f1f1f] text-white pl-12 pr-4 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#f5c518] border border-[#2a2a2a]"
                  required
                />
              </div>
              <div className="relative">
                <span className="absolute left-4 top-3.5 text-[#a1a1aa]">✉️</span>
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Email Address" 
                  className="w-full bg-[#1f1f1f] text-white pl-12 pr-4 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#f5c518] border border-[#2a2a2a]"
                  required
                />
              </div>
            </div>

            <div className="relative">
              <span className="absolute left-4 top-3.5 text-[#a1a1aa]">📱</span>
              <input 
                type="tel" 
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="Phone Number" 
                className="w-full bg-[#1f1f1f] text-white pl-12 pr-4 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#f5c518] border border-[#2a2a2a]"
                required
              />
            </div>

            <div className="relative">
              <span className="absolute left-4 top-3.5 text-[#a1a1aa]">🔒</span>
              <input 
                type="password" 
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="Password" 
                className="w-full bg-[#1f1f1f] text-white pl-12 pr-12 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#f5c518] border border-[#2a2a2a]"
                required
              />
              <span className="absolute right-4 top-3.5 text-[#a1a1aa] cursor-pointer">👁️</span>
            </div>

            <div className="relative">
              <span className="absolute left-4 top-3.5 text-[#a1a1aa]">🔒</span>
              <input 
                type="password" 
                placeholder="Confirm Password" 
                className="w-full bg-[#1f1f1f] text-white pl-12 pr-12 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#f5c518] border border-[#2a2a2a]"
                required
              />
              <span className="absolute right-4 top-3.5 text-[#a1a1aa] cursor-pointer">👁️</span>
            </div>

            <label className="flex items-start gap-2 text-sm text-[#a1a1aa] cursor-pointer mt-4">
              <input type="checkbox" className="accent-[#f5c518] mt-1" required />
              <span>I agree to the <a href="#" className="text-[#f5c518] hover:underline">Terms & Conditions</a> and <a href="#" className="text-[#f5c518] hover:underline">Privacy Policy</a></span>
            </label>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-[#f5c518] text-black font-bold py-3 rounded-xl hover:bg-[#d4a911] transition duration-300 disabled:opacity-50 flex justify-center items-center gap-2 mt-4"
            >
              {loading ? "Creating..." : "👤+ Create Account"}
            </button>
          </form>

          <div className="flex items-center my-6">
            <div className="flex-1 h-px bg-[#1f1f1f]"></div>
            <span className="px-4 text-xs text-[#a1a1aa]">or sign up with</span>
            <div className="flex-1 h-px bg-[#1f1f1f]"></div>
          </div>

          <div className="flex gap-3">
            <button className="flex-1 bg-[#1f1f1f] text-white py-2 rounded-xl hover:bg-[#2a2a2a] transition border border-[#2a2a2a] flex items-center justify-center gap-2 text-sm">
               <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-4 h-4" /> Google
            </button>
            <button className="flex-1 bg-[#1f1f1f] text-white py-2 rounded-xl hover:bg-[#2a2a2a] transition border border-[#2a2a2a] flex items-center justify-center gap-2 text-sm">
               <img src="https://www.svgrepo.com/show/475647/facebook-color.svg" alt="Facebook" className="w-4 h-4" /> Facebook
            </button>
            <button className="flex-1 bg-[#1f1f1f] text-white py-2 rounded-xl hover:bg-[#2a2a2a] transition border border-[#2a2a2a] flex items-center justify-center gap-2 text-sm">
               <img src="https://www.svgrepo.com/show/512317/apple-173.svg" alt="Apple" className="w-4 h-4 invert" /> Apple
            </button>
          </div>

          <p className="text-center text-sm text-[#a1a1aa] mt-6">
            Already have an account?{" "}
            <Link href="/login" className="text-[#f5c518] hover:underline font-semibold">
              Login Here →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}