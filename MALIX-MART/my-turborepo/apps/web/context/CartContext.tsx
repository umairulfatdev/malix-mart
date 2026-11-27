"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type CartItem = {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  quantity: number;
};

type Coupon = {
  code: string;
  discountType: "PERCENTAGE" | "FLAT";
  value: number;
  description: string;
};

type Toast = {
  message: string;
  type: "success" | "error" | "info";
};

type CartContextType = {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, newQuantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  appliedCoupon: Coupon | null;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  discountAmount: number;
  finalTotal: number;
  toast: Toast | null;
  showToast: (message: string, type?: "success" | "error" | "info") => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

const VALID_COUPONS: Record<string, Coupon> = {
  MALIX10: { code: "MALIX10", discountType: "PERCENTAGE", value: 10, description: "10% Special Discount" },
  WELCOME500: { code: "WELCOME500", discountType: "FLAT", value: 500, description: "Rs. 500 Welcome Discount" },
  FREESHIP: { code: "FREESHIP", discountType: "FLAT", value: 250, description: "Free Express Shipping Discount" },
  PAKISTAN: { code: "PAKISTAN", discountType: "PERCENTAGE", value: 14, description: "14% National Celebration Discount" },
};

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [toast, setToast] = useState<Toast | null>(null);

  // Load cart & coupon from localStorage
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("malix_cart");
      if (savedCart) setCart(JSON.parse(savedCart));

      const savedCoupon = localStorage.getItem("malix_coupon");
      if (savedCoupon) setAppliedCoupon(JSON.parse(savedCoupon));
    } catch (e) {
      console.error("Failed to parse cart storage", e);
    }
  }, []);

  // Sync cart to localStorage
  useEffect(() => {
    localStorage.setItem("malix_cart", JSON.stringify(cart));
  }, [cart]);

  // Sync coupon to localStorage
  useEffect(() => {
    if (appliedCoupon) {
      localStorage.setItem("malix_coupon", JSON.stringify(appliedCoupon));
    } else {
      localStorage.removeItem("malix_coupon");
    }
  }, [appliedCoupon]);

  const showToast = (message: string, type: "success" | "error" | "info" = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const addToCart = (item: CartItem) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === item.id);
      if (existing) {
        return prev.map((p) =>
          p.id === item.id ? { ...p, quantity: p.quantity + 1 } : p
        );
      }
      return [...prev, { ...item, quantity: item.quantity || 1 }];
    });
    showToast(`🛒 ${item.name.slice(0, 25)}... Cart mein add ho gaya!`);
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
    showToast("🗑️ Item cart se remove kar diya gaya.", "info");
  };

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity < 1) {
      removeFromCart(id);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
    showToast("🛒 Cart khali kar diya gaya.", "info");
  };

  const applyCoupon = (code: string) => {
    const formattedCode = code.trim().toUpperCase();
    const coupon = VALID_COUPONS[formattedCode];

    if (!coupon) {
      showToast("❌ Invalid Coupon Code. Try 'MALIX10' or 'WELCOME500'.", "error");
      return { success: false, message: "Invalid Coupon Code" };
    }

    if (coupon.code === "WELCOME500" && cartTotal < 2000) {
      showToast("⚠️ WELCOME500 coupon ke liye min Rs. 2,000 cart total zaroori hai.", "error");
      return { success: false, message: "Minimum cart total Rs. 2,000 required" };
    }

    setAppliedCoupon(coupon);
    showToast(`🎉 Coupon ${coupon.code} Apply Ho Gaya! (${coupon.description})`);
    return { success: true, message: `${coupon.description} Applied!` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast("Coupon remove kar diya gaya.", "info");
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  let discountAmount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountType === "PERCENTAGE") {
      discountAmount = Math.round((cartTotal * appliedCoupon.value) / 100);
    } else if (appliedCoupon.discountType === "FLAT") {
      discountAmount = Math.min(cartTotal, appliedCoupon.value);
    }
  }

  const finalTotal = Math.max(0, cartTotal - discountAmount);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        discountAmount,
        finalTotal,
        toast,
        showToast,
      }}
    >
      {children}

      {/* Global Toast Banner Component */}
      {toast && (
        <div className="fixed top-20 right-6 z-[9999] animate-in slide-in-from-top-4 duration-300">
          <div
            className={`px-5 py-3 rounded-2xl shadow-2xl text-xs font-black flex items-center gap-2 border ${
              toast.type === "success"
                ? "bg-[#141414] text-[#e8c36a] border-[#e8c36a]"
                : toast.type === "error"
                ? "bg-red-950 text-red-200 border-red-500"
                : "bg-zinc-900 text-white border-zinc-700"
            }`}
          >
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
