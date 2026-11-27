"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useCart } from "../../context/CartContext";

type PaymentMethod = "COD" | "JazzCash" | "EasyPaisa" | "Card";

export default function CheckoutPage() {
  const {
    cart,
    cartTotal,
    removeFromCart,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    discountAmount,
    finalTotal,
  } = useCart();

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "Lahore",
    paymentMethod: "COD" as PaymentMethod,
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [couponCodeInput, setCouponCodeInput] = useState("");

  const update = (field: keyof typeof form, value: string) =>
    setForm((current) => ({ ...current, [field]: value }));

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCodeInput.trim()) {
      applyCoupon(couponCodeInput);
      setCouponCodeInput("");
    }
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!cart.length) {
      setError("Your cart is empty. Please add products first.");
      return;
    }
    setSubmitting(true);
    try {
      let userId: string | null = null;
      try {
        const rawUser = localStorage.getItem("malix_user");
        if (rawUser) userId = JSON.parse(rawUser)?.id ?? null;
      } catch {
        userId = null;
      }

      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: form.fullName.trim(),
          customerPhone: form.phone.trim(),
          address: form.address.trim(),
          city: form.city.trim(),
          paymentMethod: form.paymentMethod,
          userId,
          totalAmount: finalTotal,
          items: cart.map((item) => ({ productId: item.id, quantity: item.quantity })),
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Order place nahi ho saka. Dobara try karein.");
      setOrderId(data.id || "MX-" + Math.floor(100000 + Math.random() * 900000));
      cart.forEach((item) => removeFromCart(item.id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (orderId)
    return (
      <main className="min-h-[70vh] bg-[#090909] px-4 py-16 text-white">
        <section className="mx-auto max-w-xl rounded-3xl border border-[#d4af37]/30 bg-[#121212] p-8 text-center shadow-2xl">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 text-3xl text-[#e6c35a]">
            ✓
          </div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[.3em] text-[#d4af37]">
            MALIX MART
          </p>
          <h1 className="mb-3 text-3xl font-bold">Order Confirmed!</h1>
          <p className="mb-2 text-sm text-zinc-400">
            Shukriya! Aap ka order kamyabi se record ho gaya hai.
          </p>
          <p className="mb-7 break-all rounded-xl border border-white/10 bg-black/30 p-3 font-mono text-sm text-[#e6c35a]">
            Order ID: {orderId}
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/orders"
              className="rounded-xl bg-[#d4af37] px-6 py-3 font-bold text-black hover:bg-[#edcf70] transition text-sm"
            >
              Track My Orders →
            </Link>
            <Link
              href="/shop"
              className="rounded-xl border border-white/15 px-6 py-3 font-semibold text-white hover:border-[#d4af37] transition text-sm"
            >
              Continue Shopping
            </Link>
          </div>
        </section>
      </main>
    );

  if (!cart.length)
    return (
      <main className="min-h-[60vh] bg-[#090909] px-4 py-16 text-center text-white">
        <h1 className="mb-3 text-3xl font-bold">Your Cart is Empty</h1>
        <p className="mb-6 text-zinc-400">Please add products before proceeding to checkout.</p>
        <Link
          href="/shop"
          className="inline-flex rounded-xl bg-[#d4af37] px-6 py-3 font-bold text-black text-sm"
        >
          Explore 1000+ Products
        </Link>
      </main>
    );

  const fieldClass =
    "w-full rounded-xl border border-white/10 bg-[#090909] px-4 py-3 text-white outline-none transition placeholder:text-zinc-600 focus:border-[#d4af37] text-xs sm:text-sm";

  return (
    <main className="min-h-screen bg-[#090909] px-4 py-10 text-white sm:py-14">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[.3em] text-[#d4af37]">
            Secure Checkout
          </p>
          <h1 className="text-3xl font-bold sm:text-4xl">Complete Your Order</h1>
          <p className="mt-2 text-sm text-zinc-400">
            Enter delivery details and select payment method to place your order.
          </p>
        </div>

        <div className="grid gap-7 lg:grid-cols-[1fr_360px]">
          <form onSubmit={handleSubmit} className="space-y-7 rounded-2xl border border-white/10 bg-[#121212] p-5 sm:p-7 shadow-2xl">
            {/* 1. Delivery Details */}
            <section>
              <h2 className="mb-5 text-lg font-bold flex items-center gap-2">
                <span>📍</span> 01. Delivery Information
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-2 text-xs text-zinc-300 font-semibold">
                  Full Name
                  <input
                    className={fieldClass}
                    required
                    value={form.fullName}
                    onChange={(e) => update("fullName", e.target.value)}
                    placeholder="e.g. Ali Ahmed"
                  />
                </label>
                <label className="space-y-2 text-xs text-zinc-300 font-semibold">
                  Phone Number
                  <input
                    className={fieldClass}
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    placeholder="03XX XXXXXXX"
                  />
                </label>
                <label className="space-y-2 text-xs text-zinc-300 sm:col-span-2 font-semibold">
                  Complete Address
                  <textarea
                    className={fieldClass}
                    required
                    rows={3}
                    value={form.address}
                    onChange={(e) => update("address", e.target.value)}
                    placeholder="House no, Street name, Area..."
                  />
                </label>
                <label className="space-y-2 text-xs text-zinc-300 sm:col-span-2 font-semibold">
                  City
                  <select
                    className={fieldClass}
                    value={form.city}
                    onChange={(e) => update("city", e.target.value)}
                  >
                    <option value="Lahore">Lahore</option>
                    <option value="Karachi">Karachi</option>
                    <option value="Islamabad">Islamabad</option>
                    <option value="Rawalpindi">Rawalpindi</option>
                    <option value="Faisalabad">Faisalabad</option>
                    <option value="Multan">Multan</option>
                    <option value="Peshawar">Peshawar</option>
                    <option value="Quetta">Quetta</option>
                    <option value="Other">Other City</option>
                  </select>
                </label>
              </div>
            </section>

            {/* 2. Payment Method */}
            <section className="border-t border-white/10 pt-6">
              <h2 className="mb-4 text-lg font-bold flex items-center gap-2">
                <span>💳</span> 02. Payment Method
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {(
                  [
                    ["COD", "Cash on Delivery", "Pay cash when order arrives at doorstep"],
                    ["EasyPaisa", "EasyPaisa", "Instant Mobile Wallet"],
                    ["JazzCash", "JazzCash", "Instant Mobile Wallet"],
                    ["Card", "Debit / Credit Card", "Visa & MasterCard accepted"],
                  ] as const
                ).map(([value, title, description]) => (
                  <label
                    key={value}
                    className={`flex cursor-pointer gap-3 rounded-xl border p-4 transition ${
                      form.paymentMethod === value
                        ? "border-[#d4af37] bg-[#d4af37]/10 text-white"
                        : "border-white/10 bg-black/20 text-zinc-400 hover:border-white/25"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={value}
                      checked={form.paymentMethod === value}
                      onChange={() => update("paymentMethod", value)}
                      className="mt-1 accent-[#d4af37]"
                    />
                    <span>
                      <span className="block font-bold text-sm text-white">{title}</span>
                      <span className="mt-1 block text-[11px] text-zinc-400">{description}</span>
                    </span>
                  </label>
                ))}
              </div>
            </section>

            {/* 3. Discount Code */}
            <section className="border-t border-white/10 pt-6">
              <h2 className="mb-4 text-lg font-bold flex items-center gap-2">
                <span>🏷️</span> 03. Promo Code
              </h2>
              {appliedCoupon ? (
                <div className="bg-[#d4af37]/10 border border-[#d4af37]/40 p-3 rounded-xl flex items-center justify-between">
                  <div>
                    <span className="text-xs font-black text-[#d4af37] block">
                      {appliedCoupon.code} Applied!
                    </span>
                    <span className="text-[10px] text-zinc-400">
                      {appliedCoupon.description} (-Rs. {discountAmount.toLocaleString("en-PK")})
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={removeCoupon}
                    className="text-xs text-red-400 font-bold hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponCodeInput}
                    onChange={(e) => setCouponCodeInput(e.target.value)}
                    placeholder="Try 'MALIX10' or 'WELCOME500'"
                    className={fieldClass}
                  />
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="bg-[#191919] border border-white/[.1] text-[#e8c36a] px-5 rounded-xl text-xs font-bold hover:bg-[#222] transition"
                  >
                    Apply
                  </button>
                </div>
              )}
            </section>

            {error && (
              <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-300 font-bold">
                ⚠️ {error}
              </p>
            )}

            <button
              disabled={submitting || !cart.length}
              type="submit"
              className="w-full rounded-2xl bg-gradient-to-r from-[#b88a22] via-[#e5c45b] to-[#b88a22] px-5 py-4 font-black text-black transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50 text-sm shadow-xl"
            >
              {submitting ? "Placing Order..." : `PLACE ORDER · Rs. ${finalTotal.toLocaleString("en-PK")}`}
            </button>
          </form>

          {/* Sidebar Summary */}
          <aside className="h-fit rounded-2xl border border-white/10 bg-[#121212] p-5 lg:sticky lg:top-24 shadow-2xl">
            <h2 className="mb-4 text-lg font-extrabold">
              Order Summary <span className="text-xs font-normal text-zinc-400">({cart.length} items)</span>
            </h2>
            <div className="max-h-72 space-y-3 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-3 items-center border-b border-white/[.05] pb-2">
                  <div className="w-12 h-12 rounded-lg bg-black flex items-center justify-center shrink-0 border border-white/10 overflow-hidden p-1">
                    {item.imageUrl ? (
                      <img src={item.imageUrl} alt={item.name} className="w-full h-full object-contain" />
                    ) : (
                      <span className="text-base">📦</span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-1 text-xs font-bold text-white">{item.name}</p>
                    <p className="mt-0.5 text-[10px] text-zinc-400">Qty: {item.quantity}</p>
                  </div>
                  <p className="whitespace-nowrap text-xs font-black text-[#e6c35a]">
                    Rs. {(item.price * item.quantity).toLocaleString("en-PK")}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs">
              <div className="flex justify-between text-zinc-400">
                <span>Subtotal</span>
                <span>Rs. {cartTotal.toLocaleString("en-PK")}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-green-400 font-bold">
                  <span>Discount ({appliedCoupon?.code})</span>
                  <span>- Rs. {discountAmount.toLocaleString("en-PK")}</span>
                </div>
              )}
              <div className="flex justify-between text-zinc-400">
                <span>Delivery</span>
                <span className="text-green-400 font-bold">FREE</span>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-3 text-base font-black">
                <span>Total Amount</span>
                <span className="text-[#e6c35a]">Rs. {finalTotal.toLocaleString("en-PK")}</span>
              </div>
            </div>

            <Link
              href="/cart"
              className="mt-4 block text-center text-xs text-zinc-400 hover:text-[#e6c35a] font-bold"
            >
              ← Back to Cart
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}
