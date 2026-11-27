"use client";

import Link from "next/link";

const categories = [
  { name: "Electronics", image: "/electronics.png", description: "Devices, accessories and everyday tech" },
  { name: "Fashion & Clothing", image: "/fashion.png", description: "Style essentials for every day" },
  { name: "Home & Living", image: "/home-kitchen.png", description: "Make your space feel like home" },
  { name: "Beauty & Health", image: "/beauty.png", description: "Personal care and beauty favorites" },
  { name: "Sports & Fitness", image: "/sports.png", description: "Gear to keep you moving" },
  { name: "Toys & Games", image: "/gaming.png", description: "Play, create and have fun" },
  { name: "Books & Stationery", image: "/books.png", description: "Ideas, learning and creativity" },
  { name: "Accessories", image: "/jewellery.png", description: "Finishing touches and essentials" },
  { name: "Grocery", image: "/grocery.png", description: "Daily essentials for your home" },
  { name: "Automotive", image: "/automotive.png", description: "Accessories for your journey" },
  { name: "Baby & Kids", image: "/baby-kids.png", description: "Little things for little ones" },
  { name: "Digital Products", image: "/digital-products.png", description: "Useful digital essentials" },
];

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-[#090909] px-4 py-7 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1440px]">
        <section className="relative mb-8 overflow-hidden rounded-2xl border border-[#d5ad5b]/25 bg-[radial-gradient(ellipse_at_80%_45%,rgba(196,154,67,.17),transparent_45%),linear-gradient(110deg,#171717,#0d0d0d)] px-6 py-10 text-center sm:px-10 sm:py-14">
          <p className="text-[10px] font-bold uppercase tracking-[.28em] text-[#d5ad5b]">DISCOVER MORE AT MALIX</p>
          <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">Explore all <span className="text-[#e8c36a]">categories.</span></h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-zinc-400">Browse the collections and find the products that fit your life, style and everyday needs.</p>
          <Link href="/shop" className="mt-7 inline-flex rounded-full bg-gradient-to-r from-[#e8c36a] to-[#c3943d] px-6 py-3 text-xs font-bold text-black transition hover:brightness-110">Explore all products ↗</Link>
        </section>

        <div className="mb-5 flex items-end justify-between gap-3"><div><p className="text-[10px] font-bold uppercase tracking-[.22em] text-[#d5ad5b]">FIND YOUR FAVORITES</p><h2 className="mt-2 text-2xl font-bold">Shop by category</h2></div><span className="text-xs text-zinc-500">{categories.length} collections</span></div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-6">
          {categories.map((category) => (
            <Link href={`/category/${encodeURIComponent(category.name)}`} key={category.name} className="group overflow-hidden rounded-2xl border border-white/[.08] bg-[#111] p-3 transition duration-300 hover:-translate-y-1 hover:border-[#d5ad5b]/45 hover:bg-[#17140e] sm:p-4">
              <div className="relative flex h-28 items-center justify-center overflow-hidden rounded-xl bg-[#191919] sm:h-36">
                <div className="absolute h-24 w-24 rounded-full bg-[#d5ad5b]/10 blur-2xl transition group-hover:bg-[#d5ad5b]/20"/>
                <img src={category.image} alt={category.name} className="relative z-10 h-full w-full object-contain p-3 transition duration-500 group-hover:scale-110" />
              </div>
              <h3 className="mt-4 text-sm font-bold text-zinc-100 transition group-hover:text-[#e8c36a]">{category.name}</h3>
              <p className="mt-1 min-h-9 text-[11px] leading-5 text-zinc-500">{category.description}</p>
              <span className="mt-3 inline-flex items-center gap-2 text-[11px] font-semibold text-[#d5ad5b]">Explore collection <span className="transition group-hover:translate-x-1">→</span></span>
            </Link>
          ))}
        </div>
        <section className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-2xl border border-white/[.07] bg-[#111] px-5 py-5 text-xs text-zinc-400">
          <span><b className="mr-2 text-[#e8c36a]">✦</b>Secure shopping</span>
          <span><b className="mr-2 text-[#e8c36a]">↗</b>Nationwide delivery</span>
          <span><b className="mr-2 text-[#e8c36a]">↺</b>Easy returns</span>
          <span><b className="mr-2 text-[#e8c36a]">◈</b>Customer support</span>
        </section>
      </div>
    </div>
  );
}
