"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function UserMenu() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('malix_user');
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  if (user) {
    return (
      <div className="flex flex-col items-center cursor-pointer hover:text-[#f5c518] transition">
        <span className="text-xl">👤</span>
        <span className="text-xs">Hi, {user.name.split(' ')[0]}</span>
      </div>
    );
  }

  return (
    <Link href="/login" className="flex flex-col items-center hover:text-[#f5c518] transition">
      <span className="text-xl">👤</span>
      <span className="text-xs">Account</span>
    </Link>
  );
}