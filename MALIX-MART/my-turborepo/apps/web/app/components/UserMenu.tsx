"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function UserMenu() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const checkUser = () => {
      const storedUser = localStorage.getItem("malix_user");
      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch {
          setUser(null);
        }
      } else {
        setUser(null);
      }
    };

    checkUser();
    window.addEventListener("storage", checkUser);
    return () => window.removeEventListener("storage", checkUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("malix_user");
    setUser(null);
    setMenuOpen(false);
    router.push("/login");
  };

  if (user) {
    return (
      <div className="relative">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex flex-col items-center cursor-pointer hover:text-[#e8c36a] transition text-zinc-300"
        >
          <div className="w-7 h-7 rounded-full bg-[#e8c36a] text-black font-bold flex items-center justify-center text-xs">
            {user.name?.charAt(0).toUpperCase() || "U"}
          </div>
          <span className="text-[10px] mt-0.5 max-w-[70px] truncate">
            {user.name?.split(" ")[0]}
          </span>
        </button>

        {menuOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-[#141414] border border-white/[.1] rounded-xl shadow-2xl py-2 z-50 text-xs text-white">
            <div className="px-4 py-2 border-b border-white/[.08]">
              <p className="font-bold truncate">{user.name}</p>
              <p className="text-[10px] text-zinc-400 truncate">{user.email}</p>
            </div>

            <Link
              href="/account"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 px-4 py-2 hover:bg-white/[.05] hover:text-[#e8c36a] transition"
            >
              <span>👤</span> My Account Dashboard
            </Link>

            <Link
              href="/orders"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 px-4 py-2 hover:bg-white/[.05] hover:text-[#e8c36a] transition"
            >
              <span>📦</span> My Orders
            </Link>

            <Link
              href="/wishlist"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 px-4 py-2 hover:bg-white/[.05] hover:text-[#e8c36a] transition"
            >
              <span>♡</span> My Wishlist
            </Link>

            {user.role === "ADMIN" && (
              <Link
                href="/admin"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 px-4 py-2 hover:bg-white/[.05] text-[#e8c36a] font-bold transition border-t border-white/[.08]"
              >
                <span>⚙️</span> Admin Panel
              </Link>
            )}

            {user.role === "SELLER" && (
              <Link
                href="/seller"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 px-4 py-2 hover:bg-white/[.05] text-[#e8c36a] font-bold transition border-t border-white/[.08]"
              >
                <span>🏪</span> Seller Dashboard
              </Link>
            )}

            <button
              onClick={handleLogout}
              className="w-full text-left flex items-center gap-2 px-4 py-2 hover:bg-white/[.05] text-red-400 transition border-t border-white/[.08]"
            >
              <span>🚪</span> Logout
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      href="/login"
      className="flex flex-col items-center hover:text-[#e8c36a] transition text-zinc-300"
    >
      <span className="text-xl">👤</span>
      <span className="text-[10px]">Account</span>
    </Link>
  );
}
