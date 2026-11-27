"use client";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "../../context/CartContext";

export default function CartPage() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    cartTotal,
    cartCount,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    discountAmount,
    finalTotal,
  } = useCart();

  const [couponInput, setCouponInput] = useState("");

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponInput.trim()) {
      applyCoupon(couponInput);
      setCouponInput("");
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black text-white">
            Shopping Cart <span className="text-[#e8c36a]">({cartCount} Items)</span>
          </h1>
          <p className="text-xs text-zinc-400 mt-1">Review your selected items & apply coupons</p>
        </div>
        <Link href="/shop" className="text-xs text-[#e8c36a] hover:underline font-bold">
          ← Continue Shopping
        </Link>
      </div>
      
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="flex-1 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-20 bg-[#111] rounded-3xl border border-white/[.08] flex flex-col items-center">
              <div className="w-24 h-24 bg-[#191919] rounded-full flex items-center justify-center mb-4 border border-white/[.08]">
                <span className="text-5xl">🛒</span>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Aap Ka Cart Khali Hai</h2>
              <p className="text-zinc-400 text-xs mb-6 max-w-sm">1000+ top items catalog mein se apni pasand ke products browse karein.</p>
              <Link href="/shop" className="bg-[#e8c36a] text-black font-extrabold py-3 px-8 rounded-xl hover:brightness-110 transition shadow-lg text-sm">
                Shop Products Now →
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="bg-[#111] p-4 rounded-2xl border border-white/[.08] flex flex-col sm:flex-row items-center gap-4 justify-between">
                
                {/* Product Image */}
                <div className="w-20 h-20 bg-[#171717] rounded-xl flex items-center justify-center overflow-hidden shrink-0 border border-white/[.08]">
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt={item.name} className="w-full h-full object-contain p-2" />
                  ) : (
                    <span className="text-2xl">📦</span>
                  )}
                </div>
                
                {/* Details */}
                <div className="flex-1 text-center sm:text-left min-w-0">
                  <h3 className="text-white font-bold text-sm truncate">{item.name}</h3>
                  <p className="text-[#e8c36a] font-black text-xs mt-1">
                    Rs. {Number(item.price).toLocaleString("en-PK")}
                  </p>
                </div>
                
                {/* Quantity Controls */}
                <div className="flex items-center gap-3 bg-[#181818] border border-white/[.08] px-3 py-1.5 rounded-xl">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="text-zinc-400 hover:text-white font-black text-sm w-6 text-center"
                  >
                    −
                  </button>
                  <span className="text-white font-bold text-xs w-6 text-center">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="text-zinc-400 hover:text-white font-black text-sm w-6 text-center"
                  >
                    +
                  </button>
                </div>

                {/* Subtotal & Delete */}
                <div className="text-right flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-white/[.05]">
                  <p className="font-extrabold text-sm text-white">
                    Rs. {(item.price * item.quantity).toLocaleString("en-PK")}
                  </p>
                  <button onClick={() => removeFromCart(item.id)} className="text-red-400 text-xs hover:underline font-semibold mt-1">
                    🗑️ Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Order Summary & Coupon Code */}
        {cart.length > 0 && (
          <div className="w-full lg:w-96 space-y-4">
            {/* Promo Code Input Box */}
            <div className="bg-[#111] p-6 rounded-3xl border border-white/[.08]">
              <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <span>🏷️</span> Have a Promo Code?
              </h4>
              
              {appliedCoupon ? (
                <div className="bg-[#e8c36a]/10 border border-[#e8c36a]/40 p-3 rounded-2xl flex items-center justify-between">
                  <div>
                    <span className="text-xs font-black text-[#e8c36a] block">{appliedCoupon.code}</span>
                    <span className="text-[10px] text-zinc-400">{appliedCoupon.description}</span>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-xs text-red-400 font-bold hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Try 'MALIX10' or 'WELCOME500'"
                    className="flex-1 bg-[#191919] border border-white/[.1] text-white text-xs px-3.5 py-2.5 rounded-xl focus:border-[#e8c36a] outline-none uppercase"
                  />
                  <button
                    type="submit"
                    className="bg-[#e8c36a] text-black font-extrabold px-4 rounded-xl text-xs hover:brightness-110 transition"
                  >
                    Apply
                  </button>
                </form>
              )}
              <p className="text-[10px] text-zinc-500 mt-2">Available Codes: <span className="text-zinc-300 font-semibold">MALIX10</span> (10% OFF), <span className="text-zinc-300 font-semibold">WELCOME500</span> (Rs. 500 OFF)</p>
            </div>

            {/* Summary Card */}
            <div className="bg-[#111] p-6 rounded-3xl border border-white/[.08] shadow-2xl">
              <h3 className="text-lg font-black text-white mb-4">Order Summary</h3>

              <div className="space-y-3 text-xs text-zinc-400 mb-6 border-b border-white/[.08] pb-4">
                <div className="flex justify-between">
                  <span>Subtotal ({cartCount} items):</span>
                  <span className="text-white font-bold">Rs. {cartTotal.toLocaleString("en-PK")}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-green-400 font-bold">
                    <span>Coupon Discount ({appliedCoupon?.code}):</span>
                    <span>- Rs. {discountAmount.toLocaleString("en-PK")}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Shipping Fee:</span>
                  <span className="text-green-400 font-bold">FREE</span>
                </div>
              </div>
              
              <div className="flex justify-between text-base font-black text-white mb-6">
                <span>Final Total:</span>
                <span className="text-[#e8c36a] text-xl">Rs. {finalTotal.toLocaleString("en-PK")}</span>
              </div>
              
              <Link
                href="/checkout"
                className="block text-center w-full bg-[#e8c36a] text-black font-extrabold py-3.5 rounded-2xl hover:brightness-110 transition shadow-xl text-xs"
              >
                PROCEED TO CHECKOUT →
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
