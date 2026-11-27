"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: identifier, password }),
      });
      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("malix_user", JSON.stringify(data.user));
        window.dispatchEvent(new Event("storage"));
        router.push("/account");
      } else {
        setError(data.error || "Invalid credentials");
      }
    } catch {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = (provider: "Google" | "Apple" | "Facebook") => {
    setLoading(true);
    setTimeout(() => {
      const socialUser = {
        id: `usr_${provider.toLowerCase()}_${Date.now()}`,
        name: `${provider} User`,
        email: `${provider.toLowerCase()}.user@example.com`,
        role: "CUSTOMER",
      };
      localStorage.setItem("malix_user", JSON.stringify(socialUser));
      window.dispatchEvent(new Event("storage"));
      router.push("/account");
    }, 600);
  };

  const fillDemoAccount = () => {
    setIdentifier("user@malix.com");
    setPassword("password123");
  };

  return (
    <div className="min-h-screen bg-[#090909] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-[#111] border border-white/[.08] rounded-3xl p-8 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#e8c36a] to-transparent"></div>

        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-block mb-3">
            <span className="text-2xl font-black text-[#e8c36a] tracking-wider">MALIX</span>{" "}
            <span className="text-2xl font-bold text-white">MART</span>
          </Link>
          <h1 className="text-2xl font-black text-white">Welcome <span className="text-[#e8c36a]">Back</span></h1>
          <p className="text-xs text-zinc-400 mt-1">Sign in to your account to continue</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3 rounded-xl mb-6 text-center font-semibold">
            ⚠️ {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-400 mb-1">Email or Phone</label>
            <input
              type="text"
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="Enter email or phone"
              className="w-full bg-[#191919] border border-white/[.1] rounded-xl p-3 text-xs text-white focus:border-[#e8c36a] outline-none"
            />
          </div>
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-xs font-semibold text-zinc-400">Password</label>
              <Link href="/forgot-password" className="text-[11px] text-[#e8c36a] hover:underline font-semibold">
                Forgot?
              </Link>
            </div>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-[#191919] border border-white/[.1] rounded-xl p-3 text-xs text-white focus:border-[#e8c36a] outline-none"
            />
          </div>

          <div className="flex justify-between items-center text-xs">
            <label className="flex items-center text-zinc-400 cursor-pointer">
              <input type="checkbox" className="mr-2 accent-[#e8c36a]" defaultChecked />
              Remember me
            </label>
            <button
              type="button"
              onClick={fillDemoAccount}
              className="text-[#e8c36a] hover:underline font-bold text-[11px]"
            >
              Auto-fill Demo
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#e8c36a] text-black font-extrabold py-3.5 rounded-xl text-xs hover:brightness-110 transition shadow-lg disabled:opacity-50 mt-2"
          >
            {loading ? "Signing in..." : "SIGN IN TO ACCOUNT →"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-1 h-px bg-white/[.08]"></div>
          <span className="px-3 text-[10px] text-zinc-500 uppercase font-bold tracking-wider">or continue with</span>
          <div className="flex-1 h-px bg-white/[.08]"></div>
        </div>

        {/* Social Buttons */}
        <div className="grid grid-cols-3 gap-3">
          {/* Google */}
          <button
            type="button"
            onClick={() => handleSocialLogin("Google")}
            className="flex items-center justify-center gap-2 bg-[#181818] border border-white/[.1] hover:border-[#e8c36a] text-white py-2.5 rounded-xl text-xs font-bold transition group"
            title="Sign in with Google"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#EA4335"
                d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z"
              />
              <path
                fill="#4285F4"
                d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"
              />
              <path
                fill="#FBBC05"
                d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15s.7 5.3 1.9 7.7l3.7-2.9z"
              />
              <path
                fill="#34A853"
                d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.4-6.4-5.2L1.9 16C3.7 19.7 7.5 23 12 23z"
              />
            </svg>
            <span>Google</span>
          </button>

          {/* Apple */}
          <button
            type="button"
            onClick={() => handleSocialLogin("Apple")}
            className="flex items-center justify-center gap-2 bg-[#181818] border border-white/[.1] hover:border-[#e8c36a] text-white py-2.5 rounded-xl text-xs font-bold transition"
            title="Sign in with Apple"
          >
            <span className="text-base leading-none">🍎</span>
            <span>Apple</span>
          </button>

          {/* Facebook */}
          <button
            type="button"
            onClick={() => handleSocialLogin("Facebook")}
            className="flex items-center justify-center gap-2 bg-[#181818] border border-white/[.1] hover:border-[#e8c36a] text-white py-2.5 rounded-xl text-xs font-bold transition"
            title="Sign in with Facebook"
          >
            <span className="text-blue-500 font-black text-sm">f</span>
            <span>Facebook</span>
          </button>
        </div>

        {/* Register Link */}
        <p className="text-center text-xs text-zinc-400 mt-6">
          Don't have an account?{" "}
          <Link href="/register" className="text-[#e8c36a] font-bold hover:underline">
            Create One
          </Link>
        </p>
      </div>
    </div>
  );
}
