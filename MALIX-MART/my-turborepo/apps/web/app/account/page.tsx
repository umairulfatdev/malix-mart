"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function MyAccountPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const [activeTab, setActiveTab] = useState("dashboard");
  
  // States
  const [profileData, setProfileData] = useState({ name: "", email: "", phone: "" });
  const [profileMsg, setProfileMsg] = useState({ text: "", type: "" });
  const [updating, setUpdating] = useState(false);
  const [orders, setOrders] = useState<any[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("malix_user");
      if (storedUser) {
        const parsed = JSON.parse(storedUser);
        setUser(parsed);
        setProfileData({
          name: parsed.name || "",
          email: parsed.email || "",
          phone: parsed.phone || "",
        });
      }
    } catch (err) {
      console.error("Failed to load user from localStorage", err);
    } finally {
      setLoadingUser(false);
    }
  }, []);

  useEffect(() => {
    if (activeTab === "orders" && user?.id) {
      setLoadingOrders(true);
      fetch(`/api/orders?userId=${user.id}`)
        .then((res) => res.json())
        .then((data) => {
          setOrders(Array.isArray(data) ? data : []);
          setLoadingOrders(false);
        })
        .catch(() => setLoadingOrders(false));
    }
  }, [activeTab, user]);

  const handleLogout = () => {
    localStorage.removeItem("malix_user");
    setUser(null);
    router.push("/login");
  };

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setUpdating(true);
    setProfileMsg({ text: "", type: "" });

    try {
      const res = await fetch("/api/auth/update-profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id, ...profileData }),
      });
      const data = await res.json();

      if (res.ok) {
        setProfileMsg({ text: "Profile updated successfully!", type: "success" });
        const updatedUser = { ...user, ...profileData };
        localStorage.setItem("malix_user", JSON.stringify(updatedUser));
        setUser(updatedUser);
      } else {
        setProfileMsg({ text: data.error || "Update failed", type: "error" });
      }
    } catch (err) {
      setProfileMsg({ text: "Something went wrong.", type: "error" });
    } finally {
      setUpdating(false);
    }
  };

  const fillDemoAccount = () => {
    const demo = {
      id: "usr_demo_123",
      name: "Ali Ahmed",
      email: "user@malix.com",
      phone: "03001234567",
      role: "CUSTOMER",
    };
    localStorage.setItem("malix_user", JSON.stringify(demo));
    setUser(demo);
    setProfileData({ name: demo.name, email: demo.email, phone: demo.phone });
  };

  if (loadingUser) {
    return (
      <div className="min-h-screen bg-[#090909] flex items-center justify-center text-white text-sm">
        Loading Account Information...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#090909] flex items-center justify-center px-4 py-12 text-white">
        <div className="max-w-md w-full bg-[#111] border border-white/[.08] rounded-2xl p-8 text-center shadow-2xl">
          <div className="w-16 h-16 rounded-full bg-[#e8c36a]/20 text-[#e8c36a] text-3xl font-bold flex items-center justify-center mx-auto mb-4">
            👤
          </div>
          <h1 className="text-2xl font-black mb-2">Account Not Signed In</h1>
          <p className="text-xs text-zinc-400 mb-6">
            Apna account info, orders aur settings dekhne ke liye pehle login karein.
          </p>
          <div className="flex flex-col gap-3">
            <Link
              href="/login"
              className="w-full bg-[#e8c36a] text-black font-extrabold py-3 rounded-xl hover:brightness-110 transition text-sm"
            >
              Sign In to Account
            </Link>
            <Link
              href="/register"
              className="w-full bg-[#191919] text-white font-bold py-3 rounded-xl border border-white/[.1] hover:bg-[#222] transition text-sm"
            >
              Create New Account
            </Link>
            <button
              onClick={fillDemoAccount}
              className="text-xs text-[#e8c36a] hover:underline font-semibold mt-2"
            >
              ⚡ Quick Load Demo Account
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090909] px-4 py-7 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1440px]">
        
        {/* HEADER */}
        <div className="mb-8 border-b border-white/[.08] pb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight sm:text-4xl text-white">
              My <span className="text-[#e8c36a]">Account</span>
            </h1>
            <p className="mt-2 text-sm text-zinc-400">
              Welcome back, <span className="text-white font-semibold">{user.name}</span>!
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs bg-[#e8c36a]/10 text-[#e8c36a] border border-[#e8c36a]/30 px-3 py-1 rounded-full font-bold uppercase">
              Role: {user.role || "CUSTOMER"}
            </span>
            <button
              onClick={handleLogout}
              className="text-xs text-red-400 hover:text-red-300 font-bold border border-red-500/30 px-3 py-1.5 rounded-xl bg-red-900/20 transition"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* LEFT SIDEBAR */}
          <div className="w-full lg:w-64 flex-shrink-0 space-y-2">
            <div className="bg-[#111] border border-white/[.08] rounded-2xl p-5 flex flex-col items-center mb-6 text-center shadow-lg">
              <div className="w-20 h-20 rounded-full bg-[#e8c36a]/20 flex items-center justify-center text-3xl font-bold text-[#e8c36a] mb-3 border border-[#e8c36a]/40">
                {user.name?.charAt(0).toUpperCase() || "U"}
              </div>
              <h3 className="font-bold text-white text-base">{user.name}</h3>
              <p className="text-xs text-zinc-400">{user.email}</p>
              {user.phone && <p className="text-[11px] text-zinc-500 mt-1">📞 {user.phone}</p>}
            </div>

            <nav className="bg-[#111] border border-white/[.08] rounded-2xl overflow-hidden max-h-[70vh] overflow-y-auto shadow-lg">
              {[
                { id: "dashboard", label: "Dashboard", icon: "⊞" },
                { id: "profile", label: "My Profile", icon: "👤" },
                { id: "orders", label: "My Orders", icon: "📦" },
                { id: "addresses", label: "My Addresses", icon: "📍" },
                { id: "security", label: "Security & Password", icon: "🛡️" },
                { id: "wishlist", label: "Wishlist", icon: "♡", href: "/wishlist" },
              ].map((item) => (
                item.href ? (
                  <Link
                    key={item.id}
                    href={item.href}
                    className="flex items-center gap-3 px-5 py-3 text-sm text-zinc-400 hover:bg-white/[.03] hover:text-[#e8c36a] transition border-b border-white/[.05] last:border-0"
                  >
                    <span className="text-lg">{item.icon}</span> {item.label}
                  </Link>
                ) : (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-5 py-3 text-sm transition border-b border-white/[.05] last:border-0 ${
                      activeTab === item.id
                        ? "bg-[#e8c36a] text-black font-extrabold"
                        : "text-zinc-400 hover:bg-white/[.03] hover:text-[#e8c36a]"
                    }`}
                  >
                    <span className="text-lg">{item.icon}</span> {item.label}
                  </button>
                )
              ))}
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-5 py-3 text-sm text-red-500 hover:bg-white/[.03] transition border-t border-white/[.05]"
              >
                <span className="text-lg">🚪</span> Logout
              </button>
            </nav>
          </div>

          {/* RIGHT MAIN CONTENT */}
          <div className="flex-1">
            <div className="bg-[#111] border border-white/[.08] rounded-2xl p-6 sm:p-8 shadow-2xl">
              
              {/* 1. DASHBOARD OVERVIEW */}
              {activeTab === "dashboard" && (
                <div>
                  <h2 className="text-xl font-extrabold text-white mb-6">Account Overview</h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                    <div className="bg-[#191919] border border-white/[.08] rounded-xl p-5">
                      <p className="text-xs text-zinc-500 mb-1 uppercase font-semibold">Account Status</p>
                      <p className="text-xl font-bold text-green-400">✓ Active</p>
                    </div>
                    <div className="bg-[#191919] border border-white/[.08] rounded-xl p-5">
                      <p className="text-xs text-zinc-500 mb-1 uppercase font-semibold">Account Type</p>
                      <p className="text-xl font-bold text-[#e8c36a]">{user.role || "CUSTOMER"}</p>
                    </div>
                    <div className="bg-[#191919] border border-white/[.08] rounded-xl p-5">
                      <p className="text-xs text-zinc-500 mb-1 uppercase font-semibold">Email Verified</p>
                      <p className="text-xl font-bold text-zinc-200">Yes</p>
                    </div>
                  </div>

                  {/* Profile Details Card */}
                  <div className="bg-[#181818] border border-white/[.08] rounded-2xl p-6 space-y-4 mb-8">
                    <h3 className="font-bold text-white text-base flex items-center gap-2">
                      <span>👤</span> Profile Information
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div>
                        <span className="text-zinc-500 block">Full Name:</span>
                        <span className="text-white font-bold text-sm">{user.name}</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 block">Email Address:</span>
                        <span className="text-white font-bold text-sm">{user.email}</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 block">Phone Number:</span>
                        <span className="text-white font-bold text-sm">{user.phone || "Not provided"}</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 block">Member Since:</span>
                        <span className="text-white font-bold text-sm">2026</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={() => setActiveTab("profile")}
                      className="bg-[#e8c36a] text-black font-extrabold px-6 py-2.5 rounded-xl text-xs hover:brightness-110 transition"
                    >
                      Edit Profile →
                    </button>
                    <Link
                      href="/shop"
                      className="bg-[#191919] text-white border border-white/[.1] font-bold px-6 py-2.5 rounded-xl text-xs hover:bg-[#222] transition"
                    >
                      Browse Shop Catalog →
                    </Link>
                  </div>
                </div>
              )}

              {/* 2. PROFILE EDIT */}
              {activeTab === "profile" && (
                <div>
                  <h2 className="text-xl font-extrabold text-white mb-6">Edit Profile</h2>
                  {profileMsg.text && (
                    <div
                      className={`p-3 rounded-xl mb-6 text-xs font-bold ${
                        profileMsg.type === "success"
                          ? "bg-green-500/10 border border-green-500/30 text-green-400"
                          : "bg-red-500/10 border border-red-500/30 text-red-400"
                      }`}
                    >
                      {profileMsg.text}
                    </div>
                  )}
                  <form onSubmit={handleProfileUpdate} className="space-y-5 max-w-lg">
                    <div>
                      <label className="block text-xs text-zinc-400 mb-1 font-semibold">Full Name</label>
                      <input
                        type="text"
                        value={profileData.name}
                        onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                        className="w-full bg-[#191919] border border-white/[.1] rounded-xl p-3 text-sm focus:border-[#e8c36a] outline-none text-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-zinc-400 mb-1 font-semibold">Email Address</label>
                      <input
                        type="email"
                        value={profileData.email}
                        onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                        className="w-full bg-[#191919] border border-white/[.1] rounded-xl p-3 text-sm focus:border-[#e8c36a] outline-none text-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-zinc-400 mb-1 font-semibold">Phone Number</label>
                      <input
                        type="tel"
                        value={profileData.phone}
                        onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                        className="w-full bg-[#191919] border border-white/[.1] rounded-xl p-3 text-sm focus:border-[#e8c36a] outline-none text-white"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={updating}
                      className="bg-[#e8c36a] text-black font-extrabold px-8 py-3 rounded-xl text-xs hover:brightness-110 transition disabled:opacity-50"
                    >
                      {updating ? "Saving Changes..." : "Save Changes"}
                    </button>
                  </form>
                </div>
              )}

              {/* 3. ORDERS */}
              {activeTab === "orders" && (
                <div>
                  <h2 className="text-xl font-extrabold text-white mb-6">My Orders</h2>
                  {loadingOrders ? (
                    <p className="text-xs text-zinc-500">Loading orders history...</p>
                  ) : orders.length === 0 ? (
                    <div className="text-xs text-zinc-400 text-center py-12 border border-dashed border-white/[.1] rounded-2xl">
                      <p className="mb-3">No orders placed yet.</p>
                      <Link href="/shop" className="text-[#e8c36a] font-bold hover:underline">
                        Shop Products Now →
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {orders.map((order) => (
                        <div key={order.id} className="bg-[#191919] border border-white/[.08] rounded-xl p-4">
                          <div className="flex justify-between items-start border-b border-white/[.05] pb-3 mb-3">
                            <div>
                              <p className="text-xs text-zinc-400 font-bold">Order #{order.id.slice(0, 8)}</p>
                              <p className="text-[10px] text-zinc-500 mt-1">
                                {new Date(order.createdAt).toLocaleDateString()}
                              </p>
                            </div>
                            <span className="text-xs font-black text-[#e8c36a]">
                              Rs. {order.totalAmount}
                            </span>
                          </div>
                          <div className="space-y-2">
                            {order.items?.map((item: any) => (
                              <div key={item.id} className="flex justify-between text-xs text-zinc-300">
                                <span>{item.name} (x{item.quantity})</span>
                                <span>Rs. {item.price * item.quantity}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* 4. ADDRESSES */}
              {activeTab === "addresses" && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-extrabold text-white">My Saved Addresses</h2>
                    <button className="bg-[#e8c36a] text-black font-bold px-4 py-2 rounded-xl text-xs hover:brightness-110">
                      + Add New Address
                    </button>
                  </div>
                  <div className="text-xs text-zinc-400 text-center py-12 border border-dashed border-white/[.1] rounded-2xl">
                    No delivery addresses saved yet.
                  </div>
                </div>
              )}

              {/* 5. SECURITY & PASSWORD */}
              {activeTab === "security" && (
                <div>
                  <h2 className="text-xl font-extrabold text-white mb-6 font-bold">Security & Password</h2>
                  <form className="space-y-4 max-w-md">
                    <div>
                      <label className="block text-xs text-zinc-400 mb-1">Current Password</label>
                      <input type="password" placeholder="••••••••" className="w-full bg-[#191919] border border-white/[.1] rounded-xl p-3 text-sm focus:border-[#e8c36a] outline-none text-white" />
                    </div>
                    <div>
                      <label className="block text-xs text-zinc-400 mb-1">New Password</label>
                      <input type="password" placeholder="••••••••" className="w-full bg-[#191919] border border-white/[.1] rounded-xl p-3 text-sm focus:border-[#e8c36a] outline-none text-white" />
                    </div>
                    <button type="button" className="bg-[#e8c36a] text-black font-bold px-6 py-2.5 rounded-xl text-xs hover:brightness-110 mt-2">
                      Update Password
                    </button>
                  </form>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
