"use client";
import Link from "next/link";
import { useCart } from "../../context/CartContext";

export default function CartPage() {
  // CartContext se real data aur functions uthayein
  const { cart, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <h1 className="text-3xl font-bold mb-8 text-white">
        Your Cart ({cartCount} Items)
      </h1>
      
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="flex-1 space-y-4">
          {cart.length === 0 ? (
            /* AGAR CART KHALI HO TO YE DIKHEGA (Aapke design ke mutabiq) */
            <div className="text-center py-16 bg-[#121212] rounded-2xl border border-[#1f1f1f] flex flex-col items-center">
              {/* Yahan apni 'empty-cart.png' ka path dein */}
              <div className="w-48 h-48 bg-[#1f1f1f] rounded-full flex items-center justify-center mb-6">
                <span className="text-4xl">🛒</span>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Empty Cart</h2>
              <p className="text-[#a1a1aa] mb-6">Your cart is empty</p>
              <Link href="/" className="bg-[#f5c518] text-black font-bold py-3 px-8 rounded-full hover:bg-[#d4a911] transition">
                Start Shopping
              </Link>
            </div>
          ) : (
            /* AGAR CART MEIN ITEMS HAIN TO YE DIKHEGA */
            cart.map((item) => (
              <div key={item.id} className="bg-[#121212] p-4 rounded-xl border border-[#1f1f1f] flex flex-col sm:flex-row items-center gap-4">
                
                {/* Product Image */}
                <div className="w-24 h-24 bg-[#1f1f1f] rounded-lg flex items-center justify-center overflow-hidden">
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-xs text-[#a1a1aa]">No Image</span>
                  )}
                </div>
                
                {/* Product Details */}
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="text-white font-semibold text-lg">{item.name}</h3>
                  <p className="text-[#f5c518] font-bold mt-1">Rs. {item.price}</p>
                </div>
                
                {/* Quantity & Remove */}
                <div className="flex flex-col items-center gap-2">
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="bg-[#1f1f1f] text-white w-8 h-8 rounded hover:bg-[#2a2a2a] transition"
                    >
                      -
                    </button>
                    <span className="text-white font-medium">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="bg-[#1f1f1f] text-white w-8 h-8 rounded hover:bg-[#2a2a2a] transition"
                    >
                      +
                    </button>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} className="text-red-500 text-xs hover:underline">
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Order Summary (Sirf tab dikhega jab cart khali na ho) */}
        {cart.length > 0 && (
          <div className="w-full lg:w-80">
            <div className="bg-[#121212] p-6 rounded-xl border border-[#1f1f1f]">
              <h3 className="text-xl font-bold text-white mb-4">Order Summary</h3>
              
              <div className="space-y-3 text-[#a1a1aa] mb-6 border-b border-[#1f1f1f] pb-6">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-white">Rs. {cartTotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="text-green-500">Free</span>
                </div>
              </div>
              
              <div className="flex justify-between text-lg font-bold text-white mb-6">
                <span>Total</span>
                <span className="text-[#f5c518]">Rs. {cartTotal}</span>
              </div>
              
              <Link href="/checkout" className="block text-center w-full bg-[#f5c518] text-black font-bold py-3 rounded-lg hover:bg-[#d4a911] transition">
                Proceed to Checkout
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}