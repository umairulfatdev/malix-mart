"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('malix_user', JSON.stringify(data.user));
        setMessage("Login successful! Redirecting...");
        setTimeout(() => {
          router.push('/');
          router.refresh();
        }, 1000);
      } else {
        setMessage(data.error || "Invalid email or password");
      }
    } catch (err) {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col relative overflow-hidden">
      
      {/* Background Glow Effects */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#f5c518]/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-[#f5c518]/10 blur-[120px] rounded-full"></div>
      </div>

      {/* Top Navigation */}
      <header className="w-full flex justify-between items-center p-6 relative z-10 border-b border-[#1f1f1f]">
        <Link href="/">
          <img src="/logo.png" alt="MALIX" className="h-10 object-contain" />
        </Link>
        <div className="flex items-center gap-6 text-sm text-[#a1a1aa]">
          <span className="hidden md:inline">Shop • Save • Enjoy</span>
          <button className="flex items-center gap-2 border border-[#1f1f1f] px-4 py-1.5 rounded-full hover:border-[#f5c518]">
            🌐 English
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:flex-row items-center justify-center p-6 gap-12 relative z-10 max-w-7xl mx-auto w-full">
        
        {/* Left Side - Image and Text */}
        <div className="flex-1 text-center lg:text-left">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4">
            Welcome <span className="text-[#f5c518]">Back!</span>
          </h1>
          <p className="text-xl text-[#a1a1aa] mb-8">
            Sign in to continue your<br/>smart shopping journey
          </p>
          {/* Yahan aap apni cart wali image laga sakte hain, abhi ke liye ek glowing circle use kiya hai */}
          <div className="relative w-64 h-64 mx-auto lg:mx-0">
            <div className="absolute inset-0 bg-[#f5c518]/20 blur-[50px] rounded-full"></div>
            <img src="/logo.png" alt="Shopping" className="w-full h-full object-contain relative z-10 drop-shadow-[0_0_30px_rgba(245,197,24,0.3)]" />
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full max-w-md bg-[#0a0a0a]/80 backdrop-blur-md p-8 rounded-3xl border border-[#f5c518]/30 shadow-[0_0_50px_rgba(245,197,24,0.1)] relative">
          
          <div className="text-center mb-8">
            <img src="/logo.png" alt="MALIX" className="h-16 mx-auto mb-2 object-contain" />
            <p className="text-[#a1a1aa] text-sm">Shop • Save • Enjoy</p>
          </div>

          {/* Tabs */}
          <div className="flex bg-[#1f1f1f] p-1 rounded-xl mb-6">
            <button className="flex-1 bg-[#f5c518] text-black font-bold py-2 rounded-lg flex items-center justify-center gap-2">
              👤 Login
            </button>
            <Link href="/register" className="flex-1 text-[#a1a1aa] hover:text-white font-medium py-2 rounded-lg flex items-center justify-center gap-2 transition">
              👤+ Sign Up
            </Link>
          </div>

          {message && (
            <div className={`p-3 rounded-lg mb-4 text-sm text-center ${message.includes('successful') ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
              {message}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <span className="absolute left-4 top-3.5 text-[#a1a1aa]">✉️</span>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your Email Address" 
                className="w-full bg-[#1f1f1f] text-white pl-12 pr-4 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#f5c518] border border-[#2a2a2a]"
                required
              />
            </div>

            <div className="relative">
              <span className="absolute left-4 top-3.5 text-[#a1a1aa]">🔒</span>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your Password" 
                className="w-full bg-[#1f1f1f] text-white pl-12 pr-12 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#f5c518] border border-[#2a2a2a]"
                required
              />
              <span className="absolute right-4 top-3.5 text-[#a1a1aa] cursor-pointer">👁️</span>
            </div>

            <div className="flex items-center justify-between text-sm text-[#a1a1aa]">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="accent-[#f5c518]" />
                Remember Me
              </label>
              <a href="#" className="text-[#f5c518] hover:underline">Forgot Password?</a>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-[#f5c518] text-black font-bold py-3 rounded-xl hover:bg-[#d4a911] transition duration-300 disabled:opacity-50 flex justify-center items-center gap-2"
            >
              {loading ? "Logging in..." : "→ Login"}
            </button>
          </form>

          <div className="flex items-center my-6">
            <div className="flex-1 h-px bg-[#1f1f1f]"></div>
            <span className="px-4 text-xs text-[#a1a1aa]">or continue with</span>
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
            Don't have an account?{" "}
            <Link href="/register" className="text-[#f5c518] hover:underline font-semibold">
              Sign Up Free →
            </Link>
          </p>
        </div>
      </div>

      {/* Bottom Features */}
      <div className="w-full border-t border-[#1f1f1f] bg-[#0a0a0a] py-6 relative z-10">
        <div className="container mx-auto px-4 flex flex-wrap justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <span className="text-2xl text-[#f5c518]">🛡️</span>
            <div>
              <h4 className="text-white text-sm font-bold">100% Secure Shopping</h4>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-2xl text-[#f5c518]">🚚</span>
            <div>
              <h4 className="text-white text-sm font-bold">Free Delivery All Over Pakistan</h4>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-2xl text-[#f5c518]">🔄</span>
            <div>
              <h4 className="text-white text-sm font-bold">Easy Returns Within 7 Days</h4>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-2xl text-[#f5c518]">🎧</span>
            <div>
              <h4 className="text-white text-sm font-bold">24/7 Support Live Chat</h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}