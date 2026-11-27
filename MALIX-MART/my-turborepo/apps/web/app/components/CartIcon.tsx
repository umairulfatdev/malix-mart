"use client";
import Link from "next/link";
import { useCart } from "../../context/CartContext";

export default function CartIcon() {
  const { cartCount } = useCart();
  return (
    <Link href="/cart" className="flex flex-col items-center hover:text-[#f5c518] transition relative">
      <span className="text-xl">🛒</span>
      <span className="text-xs">Cart</span>
      <span className="absolute -top-1 -right-2 bg-[#f5c518] text-black text-xs font-bold px-1.5 rounded-full">
        {cartCount}
      </span>
    </Link>
  );
}