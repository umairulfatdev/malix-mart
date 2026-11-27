"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function WishlistPage() {
  const [user, setUser] = useState<any>(null);
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const load = async (userId: string) => {
    const res = await fetch(`/api/wishlist?userId=${encodeURIComponent(userId)}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Wishlist load nahi hui");
    setItems(Array.isArray(data) ? data : []);
  };

  useEffect(() => {
    let active = true;
    try {
      const saved = localStorage.getItem("malix_user");
      const parsed = saved ? JSON.parse(saved) : null;
      if (active) setUser(parsed);
      if (parsed?.id) load(parsed.id).catch(e => active && setMessage(e.message));
    } catch { if (active) setMessage("Login information read nahi ho saki."); }
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (user?.id) setLoading(false);
    else if (user === null) setLoading(false);
  }, [user]);

  const remove = async (productId: string) => {
    if (!user?.id) return;
    const res = await fetch("/api/wishlist", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ userId: user.id, productId }) });
    if (res.ok) setItems(current => current.filter(item => item.productId !== productId));
    else setMessage("Item remove nahi ho saka.");
  };

  return <main className="min-h-[70vh] bg-[#090909] px-4 py-10 text-white"><div className="mx-auto max-w-6xl">
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.25em] text-[#c5a653]">Saved for later</p><h1 className="mt-2 text-3xl font-black md:text-4xl">My Wishlist</h1></div><Link href="/shop" className="rounded-lg border border-[#b8994d] px-5 py-3 text-sm font-bold text-[#e5c46b]">Continue Shopping</Link></div>
    {message && <p role="status" className="mb-5 rounded-lg border border-red-900 bg-red-950/30 p-3 text-sm text-red-300">{message}</p>}
    {loading ? <p className="text-zinc-400">Loading wishlist...</p> : !user?.id ? <div className="rounded-2xl border border-white/10 bg-[#141414] p-10 text-center"><h2 className="text-xl font-bold">Login required</h2><p className="mt-2 text-zinc-400">Wishlist dekhne ke liye login karein.</p><Link href="/login" className="mt-5 inline-block rounded-lg bg-[#d8b65e] px-6 py-3 font-bold text-black">Login</Link></div> : !items.length ? <div className="rounded-2xl border border-white/10 bg-[#141414] p-12 text-center"><h2 className="text-xl font-bold">Your wishlist is empty</h2><p className="mt-2 text-zinc-400">Apni pasand ke products yahan save karein.</p><Link href="/shop" className="mt-5 inline-block text-[#e5c46b]">Explore products →</Link></div> : <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{items.map(item => <article key={item.id} className="overflow-hidden rounded-2xl border border-white/10 bg-[#141414]"><Link href={`/product/${item.productId}`} className="flex h-52 items-center justify-center bg-[#0d0d0d] p-5">{item.product?.imageUrl && <img src={item.product.imageUrl} alt={item.product.name} className="h-full w-full object-contain" />}</Link><div className="p-5"><Link href={`/product/${item.productId}`} className="font-bold hover:text-[#e5c46b]">{item.product?.name || "Product"}</Link><p className="mt-2 font-black text-[#e5c46b]">Rs. {Number(item.product?.price || 0).toLocaleString("en-PK")}</p><div className="mt-4 flex gap-3"><Link href={`/product/${item.productId}`} className="flex-1 rounded-lg bg-[#d8b65e] py-2 text-center text-sm font-bold text-black">View Product</Link><button onClick={() => remove(item.productId)} className="rounded-lg border border-white/15 px-3 text-sm text-zinc-300 hover:border-red-500 hover:text-red-400">Remove</button></div></div></article>)}</div>}
  </div></main>;
}
