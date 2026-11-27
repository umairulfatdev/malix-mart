"use client";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "../../context/CartContext";

export default function CheckoutPage() {
  const { cart, cartTotal } = useCart();
  const [formData, setFormData] = useState({
    fullName: "", phone: "", address: "", city: "", paymentMethod: "COD",
  });
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#0a0a0a] text-white">
        <div className="text-6xl mb-6">✅</div>
        <h1 className="text-3xl font-bold text-[#f5c518] mb-4">Order Placed Successfully!</h1>
        <p className="text-[#a1a1aa] mb-8">Thank you for shopping with MALIX MART.</p>
        <Link href="/" className="bg-[#f5c518] text-black font-bold py-3 px-8 rounded-lg hover:bg-[#d4a911] transition">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <h1 className="text-3xl font-bold mb-8 text-white">Checkout</h1>
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1 bg-[#121212] p-6 rounded-xl border border-[#1f1f1f]">
          <form onSubmit={handleSubmit} className="space-y-4">
            <h2 className="text-xl font-bold text-white mb-4">Shipping Address</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-[#a1a1aa] mb-1">Full Name</label>
                <input type="text" required value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} className="w-full bg-[#1f1f1f] text-white p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f5c518]" />
              </div>
              <div>
                <label className="block text-sm text-[#a1a1aa] mb-1">Phone Number</label>
                <input type="tel" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full bg-[#1f1f1f] text-white p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f5c518]" />
              </div>
            </div>
            <div>
              <label className="block text-sm text-[#a1a1aa] mb-1">Complete Address</label>
              <input type="text" required value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} className="w-full bg-[#1f1f1f] text-white p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f5c518]" />
            </div>
            <div>
              <label className="block text-sm text-[#a1a1aa] mb-1">City</label>
              <input type="text" required value={formData.city} onChange={(e) => setFormData({...formData, city: e.target.value})} className="w-full bg-[#1f1f1f] text-white p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f5c518]" />
            </div>

            <h2 className="text-xl font-bold text-white mb-4 mt-8">Payment Method</h2>
            <div className="space-y-3">
              <label className="flex items-center gap-3 bg-[#1f1f1f] p-4 rounded-lg cursor-pointer border border-transparent hover:border-[#f5c518] transition">
                <input type="radio" name="payment" value="COD" checked={formData.paymentMethod === 'COD'} onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})} className="accent-[#f5c518]" />
                <span className="text-white flex-1">Cash on Delivery (COD)</span>
                <img src="/payment-cod.png" alt="COD" className="h-6 object-contain" />
              </label>
              <label className="flex items-center gap-3 bg-[#1f1f1f] p-4 rounded-lg cursor-pointer border border-transparent hover:border-[#f5c518] transition">
                <input type="radio" name="payment" value="Card" checked={formData.paymentMethod === 'Card'} onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})} className="accent-[#f5c518]" />
                <span className="text-white flex-1">Credit / Debit Card</span>
                <img src="/payment-visa.png" alt="Visa" className="h-6 object-contain" />
              </label>
              <label className="flex items-center gap-3 bg-[#1f1f1f] p-4 rounded-lg cursor-pointer border border-transparent hover:border-[#f5c518] transition">
                <input type="radio" name="payment" value="JazzCash" checked={formData.paymentMethod === 'JazzCash'} onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})} className="accent-[#f5c518]" />
                <span className="text-white flex-1">JazzCash / EasyPaisa</span>
                <img src="/payment-jazzcash.png" alt="JazzCash" className="h-6 object-contain" />
                <img src="/payment-easypaisa.png" alt="EasyPaisa" className="h-6 object-contain" />
              </label>
            </div>

            <button type="submit" className="w-full mt-6 bg-[#f5c518] text-black font-bold py-4 rounded-lg hover:bg-[#d4a911] transition text-lg">
              Place Order (Rs. {cartTotal})
            </button>
          </form>
        </div>

        <div className="w-full lg:w-80">
          <div className="bg-[#121212] p-6 rounded-xl border border-[#1f1f1f] sticky top-24">
            <h3 className="text-xl font-bold text-white mb-4">Your Order</h3>
            <div className="space-y-4 mb-4 max-h-60 overflow-y-auto">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center gap-2">
                  <div className="flex items-center gap-2">
                    <img src={item.imageUrl || "/placeholder.png"} alt={item.name} className="w-10 h-10 rounded object-cover" />
                    <div>
                      <p className="text-white text-sm truncate max-w-[120px]">{item.name}</p>
                      <p className="text-[#a1a1aa] text-xs">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <span className="text-[#f5c518] font-semibold">Rs. {item.price * item.quantity}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-[#1f1f1f] pt-4 flex justify-between text-lg font-bold text-white">
              <span>Total</span>
              <span className="text-[#f5c518]">Rs. {cartTotal}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}