"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

type UserRow = {
  id: string; name: string; email: string; phone: string | null; role: string;
  isActive: boolean; createdAt: string;
  _count: { orders: number; reviews: number; wishlist: number };
  sellerProfile: { storeName: string; isApproved: boolean } | null;
};

export default function AdminUsersPage() {
  const [adminId, setAdminId] = useState("");
  const [users, setUsers] = useState<UserRow[]>([]);
  const [q, setQ] = useState("");
  const [role, setRole] = useState("ALL");
  const [status, setStatus] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem("malix_user");
      const current = raw ? JSON.parse(raw) : null;
      if (current?.id) setAdminId(current.id);
      else { setError("Admin login required."); setLoading(false); }
    } catch { setError("Login data read nahi ho saka."); setLoading(false); }
  }, []);

  const load = useCallback(async () => {
    if (!adminId) return;
    setLoading(true); setError("");
    try {
      const params = new URLSearchParams({ userId: adminId, q, role, status });
      const response = await fetch(`/api/admin/users?${params}`, { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Users load nahi huay.");
      setUsers(data.users || []);
    } catch (e) { setError(e instanceof Error ? e.message : "Request failed."); }
    finally { setLoading(false); }
  }, [adminId, q, role, status]);

  useEffect(() => { const handle = setTimeout(load, 250); return () => clearTimeout(handle); }, [load]);

  async function setAccountStatus(user: UserRow) {
    const next = !user.isActive;
    const confirmed = window.confirm(
      next
        ? `Kya ${user.name} ka account dobara activate karna hai?`
        : `Kya ${user.name} ka account disable karna hai? Is user ka login block ho jayega.`
    );
    if (!confirmed) return;
    setBusy(user.id); setError(""); setNotice("");
    try {
      const response = await fetch("/api/admin/users", {
        method: "PATCH", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ adminId, userId: user.id, isActive: next }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Account update failed.");
      setNotice(`${user.name} ka account ${next ? "activate" : "disable"} ho gaya.`);
      await load();
    } catch (e) { setError(e instanceof Error ? e.message : "Update failed."); }
    finally { setBusy(""); }
  }

  return (
    <main className="min-h-screen bg-[#090909] px-4 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div><p className="text-xs font-bold uppercase tracking-[.3em] text-[#c9a45c]">MALIX MART / ACCOUNTS</p>
            <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Customer & User Management</h1>
            <p className="mt-2 text-sm text-zinc-400">Search accounts, review activity counts, and control account access.</p>
          </div>
          <Link href="/admin" className="rounded-xl border border-[#594625] px-4 py-2 text-sm text-[#e4c477]">← Admin Dashboard</Link>
        </header>

        {error && <div role="alert" className="mb-4 rounded-xl border border-red-900 bg-red-950/40 p-3 text-sm text-red-200">{error}</div>}
        {notice && <div role="status" className="mb-4 rounded-xl border border-emerald-900 bg-emerald-950/30 p-3 text-sm text-emerald-200">{notice}</div>}

        <section className="mb-5 grid gap-3 rounded-2xl border border-[#393020] bg-[#14120f] p-4 md:grid-cols-[1fr_180px_180px]">
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search name, email or phone..." className="min-w-0 rounded-xl border border-[#514126] bg-[#090909] px-4 py-3 text-sm text-white outline-none focus:border-[#d7b66a]" />
          <select value={role} onChange={e=>setRole(e.target.value)} className="rounded-xl border border-[#514126] bg-[#090909] px-3 py-3 text-sm"><option value="ALL">All roles</option><option value="CUSTOMER">Customer</option><option value="SELLER">Seller</option></select>
          <select value={status} onChange={e=>setStatus(e.target.value)} className="rounded-xl border border-[#514126] bg-[#090909] px-3 py-3 text-sm"><option value="ALL">All account status</option><option value="ACTIVE">Active</option><option value="DISABLED">Disabled</option></select>
        </section>

        <div className="mb-3 flex items-center justify-between text-sm text-zinc-400"><span>{users.length} accounts shown</span><span>Maximum 250 per request</span></div>
        {loading ? <p className="rounded-2xl border border-[#393020] p-10 text-center text-zinc-400">Loading accounts...</p> :
          users.length === 0 ? <p className="rounded-2xl border border-[#393020] p-10 text-center text-zinc-400">No accounts match these filters.</p> :
          <div className="space-y-3">{users.map(user => (
            <article key={user.id} className="rounded-2xl border border-[#393020] bg-[#14120f] p-4 sm:p-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2"><h2 className="font-bold">{user.name}</h2>
                    <span className="rounded-full border border-[#594625] px-2 py-1 text-[10px] uppercase tracking-wider text-[#e4c477]">{user.role}</span>
                    <span className={`rounded-full px-2 py-1 text-[10px] ${user.isActive ? "bg-emerald-950 text-emerald-300" : "bg-red-950 text-red-300"}`}>{user.isActive ? "ACTIVE" : "DISABLED"}</span>
                  </div>
                  <p className="mt-1 break-all text-sm text-zinc-300">{user.email}</p>
                  <p className="mt-1 text-xs text-zinc-500">{user.phone || "No phone"} · Joined {new Date(user.createdAt).toLocaleDateString()}</p>
                  {user.sellerProfile && <p className="mt-2 text-xs text-[#d7b66a]">Store: {user.sellerProfile.storeName} · {user.sellerProfile.isApproved ? "Seller approved" : "Seller pending"}</p>}
                </div>
                <div className="grid grid-cols-3 gap-3 text-center text-xs text-zinc-400 lg:min-w-[300px]">
                  <div className="rounded-xl bg-[#0b0b0b] p-3"><strong className="block text-lg text-white">{user._count.orders}</strong>Orders</div>
                  <div className="rounded-xl bg-[#0b0b0b] p-3"><strong className="block text-lg text-white">{user._count.reviews}</strong>Reviews</div>
                  <div className="rounded-xl bg-[#0b0b0b] p-3"><strong className="block text-lg text-white">{user._count.wishlist}</strong>Wishlist</div>
                </div>
                <button disabled={busy===user.id} onClick={()=>setAccountStatus(user)} className={`rounded-xl px-4 py-2.5 text-sm font-bold disabled:opacity-50 ${user.isActive ? "border border-red-900 text-red-300 hover:bg-red-950/40" : "bg-[#d7b66a] text-black hover:bg-[#e8ca7c]"}`}>
                  {busy===user.id ? "Saving..." : user.isActive ? "Disable account" : "Activate account"}
                </button>
              </div>
            </article>
          ))}</div>
        }
      </div>
    </main>
  );
}
