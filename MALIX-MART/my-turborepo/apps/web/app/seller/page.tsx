"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";

type SellerData = { id: string; storeName: string; description: string | null; isApproved: boolean; products: { id: string; name: string; price: number; stock: number; isApproved: boolean }[] };
type StoredUser = { id: string; name: string; email: string; role: string };

export default function SellerDashboardPage() {
  const [user, setUser] = useState<StoredUser | null>(null);
  const [seller, setSeller] = useState<SellerData | null>(null);
  const [storeName, setStoreName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function loadSeller(userId: string) {
    setLoading(true); setError("");
    try {
      const response = await fetch(`/api/seller/profile?userId=${encodeURIComponent(userId)}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Seller profile load nahi hua.");
      setSeller(data.seller || null);
      if (data.seller) { setStoreName(data.seller.storeName); setDescription(data.seller.description || ""); }
    } catch (e) { setError(e instanceof Error ? e.message : "Unexpected error"); }
    finally { setLoading(false); }
  }

  useEffect(() => {
    try {
      const raw = localStorage.getItem("malix_user");
      if (!raw) { setLoading(false); return; }
      const parsed = JSON.parse(raw) as StoredUser;
      if (!parsed?.id) { setLoading(false); return; }
      setUser(parsed); void loadSeller(parsed.id);
    } catch { setError("Account information read nahi ho saki."); setLoading(false); }
  }, []);

  async function submitProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (!user) return;
    setSaving(true); setError(""); setMessage("");
    try {
      const response = await fetch("/api/seller/profile", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ userId: user.id, storeName, description }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Store save nahi ho saka.");
      setSeller(data.seller); setMessage("Store profile submit ho gaya. Admin approval ke baad products add kar sakte hain.");
      const nextUser = { ...user, role: "SELLER" }; setUser(nextUser); localStorage.setItem("malix_user", JSON.stringify(nextUser));
    } catch (e) { setError(e instanceof Error ? e.message : "Unexpected error"); }
    finally { setSaving(false); }
  }

  if (loading) return <main className="min-h-screen bg-[#090909] p-8 text-white">Loading seller portal...</main>;
  if (!user) return <main className="min-h-screen bg-[#090909] px-5 py-20 text-white"><div className="mx-auto max-w-xl rounded-3xl border border-[#302817] bg-[#111] p-8 text-center"><p className="text-sm uppercase tracking-[.25em] text-[#d6ad52]">MALIX-MART SELLER</p><h1 className="mt-3 text-3xl font-bold">Sign in to continue</h1><p className="mt-3 text-zinc-400">Seller portal use karne ke liye pehle apne customer account mein login karein.</p><Link href="/login" className="mt-7 inline-block rounded-xl bg-[#d6ad52] px-6 py-3 font-semibold text-black">Login</Link></div></main>;

  return <main className="min-h-screen bg-[#090909] px-4 py-8 text-white sm:px-6"><div className="mx-auto max-w-6xl">
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#29231a] pb-6"><div><p className="text-xs font-semibold uppercase tracking-[.3em] text-[#d6ad52]">MALIX-MART / PARTNER</p><h1 className="mt-2 text-3xl font-bold sm:text-4xl">Seller dashboard</h1><p className="mt-2 text-sm text-zinc-400">Welcome, {user.name}</p></div><Link href="/" className="rounded-xl border border-[#4b3a1d] px-4 py-2 text-sm text-[#e5c477]">← Back to store</Link></div>
    {error && <p className="mt-5 rounded-xl border border-red-900 bg-red-950/40 p-3 text-sm text-red-300">{error}</p>}{message && <p className="mt-5 rounded-xl border border-emerald-900 bg-emerald-950/30 p-3 text-sm text-emerald-300">{message}</p>}
    {!seller ? <section className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.1fr]"><div className="rounded-3xl border border-[#302817] bg-gradient-to-br from-[#1a1710] to-[#101010] p-7"><span className="text-4xl">♛</span><h2 className="mt-5 text-2xl font-bold">Start selling on MALIX</h2><p className="mt-3 leading-7 text-zinc-400">Apna store profile submit karein. Admin approval ke baad aap apni product inventory manage kar sakenge.</p><ul className="mt-6 space-y-3 text-sm text-zinc-300"><li>✦ Apni store identity</li><li>✦ Product catalogue management</li><li>✦ Inventory aur stock overview</li></ul></div><form onSubmit={submitProfile} className="rounded-3xl border border-[#302817] bg-[#111] p-7"><h2 className="text-xl font-bold">Create seller profile</h2><label className="mt-6 block text-sm text-zinc-300">Store name</label><input required minLength={2} maxLength={80} value={storeName} onChange={e=>setStoreName(e.target.value)} className="mt-2 w-full rounded-xl border border-[#393126] bg-[#090909] px-4 py-3 outline-none focus:border-[#d6ad52]" placeholder="e.g. MALIX Tech Store"/><label className="mt-5 block text-sm text-zinc-300">Store description</label><textarea maxLength={500} rows={4} value={description} onChange={e=>setDescription(e.target.value)} className="mt-2 w-full rounded-xl border border-[#393126] bg-[#090909] px-4 py-3 outline-none focus:border-[#d6ad52]" placeholder="Tell customers about your store"/><button disabled={saving} className="mt-6 w-full rounded-xl bg-[#d6ad52] px-5 py-3 font-bold text-black disabled:opacity-50">{saving ? "Submitting..." : "Submit for approval"}</button></form></section> : <><section className="mt-8 rounded-3xl border border-[#302817] bg-[#111] p-6"><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs uppercase tracking-[.2em] text-zinc-500">Your store</p><h2 className="mt-1 text-2xl font-bold">{seller.storeName}</h2><p className="mt-2 text-sm text-zinc-400">{seller.description || "No store description added."}</p></div><span className={`rounded-full px-4 py-2 text-xs font-bold ${seller.isApproved ? "bg-emerald-950 text-emerald-300" : "bg-amber-950 text-amber-300"}`}>{seller.isApproved ? "APPROVED" : "PENDING APPROVAL"}</span></div></section><section className="mt-6 grid gap-4 sm:grid-cols-3"><div className="rounded-2xl border border-[#302817] bg-[#111] p-5"><p className="text-sm text-zinc-400">Total products</p><p className="mt-2 text-3xl font-bold text-[#e3bd69]">{seller.products.length}</p></div><div className="rounded-2xl border border-[#302817] bg-[#111] p-5"><p className="text-sm text-zinc-400">Approved products</p><p className="mt-2 text-3xl font-bold text-[#e3bd69]">{seller.products.filter(p=>p.isApproved).length}</p></div><div className="rounded-2xl border border-[#302817] bg-[#111] p-5"><p className="text-sm text-zinc-400">Total stock units</p><p className="mt-2 text-3xl font-bold text-[#e3bd69]">{seller.products.reduce((n,p)=>n+p.stock,0)}</p></div></section>{!seller.isApproved && <p className="mt-6 rounded-2xl border border-amber-900/70 bg-amber-950/30 p-4 text-sm text-amber-200">Aapka seller account admin approval ka wait kar raha hai. Approval se pehle product listing disabled hai.</p>}<section className="mt-6 rounded-3xl border border-[#302817] bg-[#111] p-6"><div className="flex items-center justify-between gap-3"><h2 className="text-xl font-bold">Your inventory</h2>{seller.isApproved && <Link href="/seller/products/new" className="rounded-xl bg-[#d6ad52] px-4 py-2 text-sm font-bold text-black">+ Add product</Link>}</div>{seller.products.length===0 ? <p className="py-10 text-center text-sm text-zinc-500">Abhi koi seller product nahi hai.</p> : <div className="mt-5 overflow-x-auto"><table className="w-full min-w-[560px] text-left text-sm"><thead className="text-xs uppercase text-zinc-500"><tr><th className="pb-3">Product</th><th className="pb-3">Price</th><th className="pb-3">Stock</th><th className="pb-3">Status</th></tr></thead><tbody>{seller.products.map(p=><tr key={p.id} className="border-t border-[#29231a]"><td className="py-4 font-medium">{p.name}</td><td className="py-4 text-[#e3bd69]">Rs. {p.price.toLocaleString()}</td><td className="py-4">{p.stock}</td><td className="py-4">{p.isApproved ? <span className="text-emerald-400">Live</span> : <span className="text-amber-300">Review pending</span>}</td></tr>)}</tbody></table></div>}</section></>}
  </div></main>;
}
