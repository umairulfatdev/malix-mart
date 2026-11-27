"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { useCart } from "../../context/CartContext";

type PaymentMethod = "COD" | "JazzCash" | "EasyPaisa" | "Card";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartTotal, removeFromCart } = useCart();
  const [form, setForm] = useState({ fullName: "", phone: "", address: "", city: "", paymentMethod: "COD" as PaymentMethod });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const shipping = 0;
  const total = useMemo(() => cartTotal - discount + shipping, [cartTotal, discount, shipping]);

  const update = (field: keyof typeof form, value: string) => setForm((current) => ({ ...current, [field]: value }));

  const applyCoupon = () => {
    if (couponCode.toUpperCase() === "MALIX10") {
      setDiscount(cartTotal * 0.10);
      alert("Coupon applied! 10% off.");
    } else {
      alert("Invalid coupon code.");
    }
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!cart.length) { setError("Your cart is empty. Please add products first."); return; }
    setSubmitting(true);
    try {
      let userId: string | null = null;
      try {
        const rawUser = localStorage.getItem("malix_user");
        if (rawUser) userId = JSON.parse(rawUser)?.id ?? null;
      } catch { userId = null; }

      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: form.fullName.trim(), customerPhone: form.phone.trim(),
          address: form.address.trim(), city: form.city.trim(),
          paymentMethod: form.paymentMethod, userId, totalAmount: total,
          items: cart.map((item) => ({ productId: item.id, quantity: item.quantity })),
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Order place nahi ho saka. Dobara try karein.");
      setOrderId(data.id);
      cart.forEach((item) => removeFromCart(item.id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error. Please try again.");
    } finally { setSubmitting(false); }
  }

  if (orderId) return (
    <main className="min-h-[70vh] bg-[#090909] px-4 py-16 text-white">
      <section className="mx-auto max-w-xl rounded-3xl border border-[#d4af37]/30 bg-[#121212] p-8 text-center shadow-2xl shadow-black">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 text-3xl text-[#e6c35a]">✓</div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-[.3em] text-[#d4af37]">MALIX-MART</p>
        <h1 className="mb-3 text-3xl font-bold">Order confirmed</h1>
        <p className="mb-2 text-sm text-zinc-400">Your order has been successfully received.</p>
        <p className="mb-7 break-all rounded-xl border border-white/10 bg-black/30 p-3 font-mono text-sm text-[#e6c35a]">Order ID: {orderId}</p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/orders" className="rounded-xl bg-[#d4af37] px-6 py-3 font-bold text-black hover:bg-[#edcf70]">Track my orders</Link>
          <Link href="/shop" className="rounded-xl border border-white/15 px-6 py-3 font-semibold text-white hover:border-[#d4af37]">Continue shopping</Link>
        </div>
      </section>
    </main>
  );

  if (!cart.length) return (
    <main className="min-h-[60vh] bg-[#090909] px-4 py-16 text-center text-white">
      <h1 className="mb-3 text-3xl font-bold">Your cart is empty</h1>
      <p className="mb-6 text-zinc-400">Please add products before proceeding to checkout.</p>
      <Link href="/shop" className="inline-flex rounded-xl bg-[#d4af37] px-6 py-3 font-bold text-black">Explore products</Link>
    </main>
  );

  const fieldClass = "w-full rounded-xl border border-white/10 bg-[#090909] px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-[#d4af37]";
  return (
    <main className="min-h-screen bg-[#090909] px-4 py-10 text-white sm:py-14">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[.3em] text-[#d4af37]">Secure checkout</p>
          <h1 className="text-3xl font-bold sm:text-4xl">Complete your order</h1>
          <p className="mt-2 text-sm text-zinc-400">Enter delivery details and confirm your order.</p>
        </div>
        <div className="grid gap-7 lg:grid-cols-[1fr_360px]">
          <form onSubmit={handleSubmit} className="space-y-7 rounded-2xl border border-white/10 bg-[#121212] p-5 sm:p-7">
            <section>
              <h2 className="mb-5 text-lg font-bold">01. Delivery information</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-2 text-sm text-zinc-300">Full name<input className={fieldClass} required value={form.fullName} onChange={(e) => update("fullName", e.target.value)} placeholder="Your full name" /></label>
                <label className="space-y-2 text-sm text-zinc-300">Phone number<input className={fieldClass} required type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="03XX XXXXXXX" /></label>
                <label className="space-y-2 text-sm text-zinc-300 sm:col-span-2">Complete address<textarea className={fieldClass} required rows={3} value={form.address} onChange={(e) => update("address", e.target.value)} placeholder="House, street, area..."></textarea></label>
                <label className="space-y-2 text-sm text-zinc-300 sm:col-span-2">City<input className={fieldClass} required value={form.city} onChange={(e) => update("city", e.target.value)} placeholder="Lahore" /></label>
              </div>
            </section>
            <section className="border-t border-white/10 pt-6">
              <h2 className="mb-4 text-lg font-bold">02. Payment method</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {([ ["COD", "Cash on Delivery", "Pay when your order arrives"], ["JazzCash", "JazzCash", "Payment instructions will be shared"], ["EasyPaisa", "EasyPaisa", "Payment instructions will be shared"], ["Card", "Debit / Credit Card", "Gateway setup required"] ] as const).map(([value, title, description]) => (
                  <label key={value} className={`flex cursor-pointer gap-3 rounded-xl border p-4 transition ${form.paymentMethod === value ? "border-[#d4af37] bg-[#d4af37]/5" : "border-white/10 bg-black/20 hover:border-white/25"}`}>
                    <input type="radio" name="payment" value={value} checked={form.paymentMethod === value} onChange={() => update("paymentMethod", value)} className="mt-1 accent-[#d4af37]" />
                    <span><span className="block font-semibold">{title}</span><span className="mt-1 block text-xs text-zinc-500">{description}</span></span>
                  </label>
                ))}
              </div>
            </section>
            <section className="border-t border-white/10 pt-6">
              <h2 className="mb-4 text-lg font-bold">03. Discount code</h2>
              <div className="flex gap-2">
                <input type="text" value={couponCode} onChange={(e) => setCouponCode(e.target.value)} placeholder="Try 'MALIX10'" className={fieldClass} />
                <button type="button" onClick={applyCoupon} className="bg-[#191919] border border-white/[.1] text-[#e8c36a] px-4 rounded-lg text-sm hover:bg-[#222]">Apply</button>
              </div>
              {discount > 0 && <p className="mt-2 text-xs text-green-500">Coupon applied: -Rs. {discount.toLocaleString()}</p>}
            </section>
            {error && <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">{error}</p>}
            <button disabled={submitting || !cart.length} type="submit" className="w-full rounded-xl bg-gradient-to-r from-[#b88a22] via-[#e5c45b] to-[#b88a22] px-5 py-4 font-extrabold text-black transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50">{submitting ? "Placing your order..." : `Place order · Rs. ${total.toLocaleString("en-PK")}`}</button>
          </form>
          <aside className="h-fit rounded-2xl border border-white/10 bg-[#121212] p-5 lg:sticky lg:top-24">
            <h2 className="mb-5 text-lg font-bold">Order summary <span className="text-sm font-normal text-zinc-500">({cart.length} products)</span></h2>
            <div className="max-h-80 space-y-4 overflow-y-auto">
              {cart.map((item) => <div key={item.id} className="flex gap-3">
                <img src={item.imageUrl || "/placeholder.png"} alt={item.name} className="h-14 w-14 rounded-lg bg-black object-cover" />
                <div className="min-w-0 flex-1"><p className="line-clamp-2 text-sm font-medium">{item.name}</p><p className="mt-1 text-xs text-zinc-500">Qty: {item.quantity}</p></div>
                <p className="whitespace-nowrap text-sm font-semibold text-[#e6c35a]">Rs. {(item.price * item.quantity).toLocaleString("en-PK")}</p>
              </div>)}
            </div>
            <div className="mt-5 space-y-3 border-t border-white/10 pt-5 text-sm">
              <div className="flex justify-between text-zinc-400"><span>Subtotal</span><span>Rs. {cartTotal.toLocaleString("en-PK")}</span></div>
              {discount > 0 && <div className="flex justify-between text-green-500"><span>Discount</span><span>-Rs. {discount.toLocaleString("en-PK")}</span></div>}
              <div className="flex justify-between text-zinc-400"><span>Delivery</span><span className="text-emerald-400">Free</span></div>
              <div className="flex justify-between border-t border-white/10 pt-4 text-base font-bold"><span>Total</span><span className="text-[#e6c35a]">Rs. {total.toLocaleString("en-PK")}</span></div>
            </div>
            <Link href="/cart" className="mt-5 block text-center text-sm text-zinc-500 hover:text-[#e6c35a]">← Back to cart</Link>
          </aside>
        </div>
      </div>
    </main>
  );
}