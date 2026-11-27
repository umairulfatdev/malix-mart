"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

type Product = {
  id: string;
  name: string;
  price: number;
  originalPrice?: number | null;
  imageUrl?: string | null;
  category?: string;
  description?: string | null;
};

const categories = [
  { name: "Electronics", image: "/electronics.png", href: "/category/electronics" },
  { name: "Fashion", image: "/fashion.png", href: "/category/fashion" },
  { name: "Beauty", image: "/beauty.png", href: "/category/beauty" },
  { name: "Home & Kitchen", image: "/home-kitchen.png", href: "/category/home-kitchen" },
  { name: "Gaming", image: "/gaming.png", href: "/category/gaming" },
  { name: "Sports", image: "/sports.png", href: "/category/sports" },
  { name: "Books", image: "/books.png", href: "/category/books" },
  { name: "Grocery", image: "/grocery.png", href: "/category/grocery" },
];

const benefits = [
  { icon: "✦", title: "Secure Shopping", detail: "Protected checkout" },
  { icon: "↗", title: "Nationwide Delivery", detail: "Across Pakistan" },
  { icon: "↺", title: "Easy Returns", detail: "Simple return process" },
  { icon: "◈", title: "Customer Support", detail: "We're here to help" },
];

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    let active = true;
    fetch("/api/products")
      .then((response) => {
        if (!response.ok) throw new Error("Products could not be loaded");
        return response.json();
      })
      .then((data) => {
        if (!active) return;
        const list = Array.isArray(data) ? data : Array.isArray(data?.products) ? data.products : [];
        setProducts(list);
      })
      .catch(() => {
        if (active) setLoadError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const featured = products.slice(0, 8);

  return (
    <div className="malix-home">
      <section className="mx-auto w-full max-w-[1440px] px-4 pt-6 sm:px-6 lg:px-8 lg:pt-9">
        <div className="malix-hero">
          <div className="malix-hero-glow" />
          <div className="relative z-10 grid min-h-[430px] items-center gap-6 px-6 py-10 sm:px-10 lg:grid-cols-[1.05fr_.95fr] lg:px-14">
            <div className="max-w-2xl">
              <span className="malix-eyebrow"><span /> THE MALIX COLLECTION</span>
              <h1 className="mt-6 text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Find your next
                <span className="malix-gold-text block">favorite thing.</span>
              </h1>
              <p className="mt-5 max-w-lg text-sm leading-7 text-zinc-300 sm:text-base">
                Discover thoughtfully selected products, exceptional value and a shopping experience made around you.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/shop" className="malix-button-primary">Explore the store <span>↗</span></Link>
                <Link href="/categories" className="malix-button-secondary">Browse categories</Link>
              </div>
              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-xs text-zinc-400">
                <span><b className="text-[#e8c36a]">01</b> Curated finds</span>
                <span><b className="text-[#e8c36a]">02</b> Great value</span>
                <span><b className="text-[#e8c36a]">03</b> Easy shopping</span>
              </div>
            </div>
            <div className="relative mx-auto flex h-[250px] w-full max-w-[560px] items-center justify-center sm:h-[330px] lg:h-[390px]">
              <div className="absolute h-64 w-64 rounded-full border border-[#c49a43]/20 shadow-[0_0_90px_rgba(196,154,67,.14)] sm:h-80 sm:w-80" />
              <div className="absolute h-52 w-52 rounded-full border border-dashed border-[#c49a43]/30 sm:h-64 sm:w-64" />
              <img src="/hero-banner.png" alt="Featured MALIX products" className="relative z-10 h-full w-full object-contain drop-shadow-[0_20px_45px_rgba(0,0,0,.65)]" />
              <div className="absolute bottom-2 right-1 rounded-xl border border-[#c49a43]/30 bg-black/65 px-4 py-3 backdrop-blur">
                <p className="text-[10px] uppercase tracking-[.25em] text-zinc-400">Discover more</p>
                <p className="mt-1 text-sm font-semibold text-[#e8c36a]">Only at MALIX</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-[1440px] grid-cols-2 gap-3 px-4 py-6 sm:grid-cols-4 sm:px-6 lg:px-8">
        {benefits.map((item) => (
          <div key={item.title} className="malix-benefit">
            <span className="malix-benefit-icon">{item.icon}</span>
            <div><p className="text-sm font-semibold text-white">{item.title}</p><p className="mt-1 text-xs text-zinc-500">{item.detail}</p></div>
          </div>
        ))}
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div><p className="malix-section-kicker">EXPLORE THE STORE</p><h2 className="malix-section-title">Shop by category</h2></div>
          <Link href="/categories" className="malix-text-link">All categories <span>→</span></Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {categories.map((category) => (
            <Link href={category.href} key={category.name} className="malix-category group">
              <div className="flex h-24 items-center justify-center overflow-hidden rounded-xl bg-[#171717] sm:h-28">
                <img src={category.image} alt={category.name} className="h-full w-full object-contain p-3 transition duration-300 group-hover:scale-110" />
              </div>
              <p className="mt-3 text-center text-xs font-medium text-zinc-300 transition group-hover:text-[#e8c36a] sm:text-sm">{category.name}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div><p className="malix-section-kicker">HANDPICKED FOR YOU</p><h2 className="malix-section-title">Featured products</h2><p className="mt-2 text-sm text-zinc-500">A few favorites worth discovering.</p></div>
          <Link href="/shop" className="malix-text-link">View all <span>→</span></Link>
        </div>
        {loading ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-72 animate-pulse rounded-2xl border border-white/5 bg-[#151515]" />)}</div>
        ) : loadError ? (
          <div className="malix-empty"><p className="font-semibold text-white">Products are temporarily unavailable.</p><p className="mt-2 text-sm text-zinc-500">Please try again in a moment.</p><button onClick={() => window.location.reload()} className="malix-button-secondary mt-5">Try again</button></div>
        ) : featured.length === 0 ? (
          <div className="malix-empty"><p className="font-semibold text-white">New products are coming soon.</p><p className="mt-2 text-sm text-zinc-500">Please check back shortly.</p></div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {featured.map((product) => (
              <article key={product.id} className="malix-product-card group">
                <Link href={`/product/${product.id}`} className="block">
                  <div className="relative flex h-40 items-center justify-center overflow-hidden bg-[#171717] sm:h-56">
                    {product.imageUrl ? <img src={product.imageUrl} alt={product.name} className="h-full w-full object-contain p-4 transition duration-500 group-hover:scale-105" /> : <span className="text-xs text-zinc-600">Image coming soon</span>}
                    <span className="absolute left-3 top-3 rounded-full border border-[#c49a43]/30 bg-black/70 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider text-[#e8c36a]">Featured</span>
                  </div>
                  <div className="p-3 sm:p-4">
                    <p className="text-[10px] uppercase tracking-[.18em] text-zinc-500">{product.category || "MALIX PICK"}</p>
                    <h3 className="mt-2 line-clamp-2 min-h-10 text-sm font-semibold text-zinc-100 transition group-hover:text-[#e8c36a]">{product.name}</h3>
                    <div className="mt-3 flex flex-wrap items-baseline gap-2">
                      <span className="text-base font-bold text-[#e8c36a]">Rs. {Number(product.price).toLocaleString("en-PK")}</span>
                      {product.originalPrice ? <span className="text-xs text-zinc-600 line-through">Rs. {Number(product.originalPrice).toLocaleString("en-PK")}</span> : null}
                    </div>
                  </div>
                </Link>
                <div className="px-3 pb-3 sm:px-4 sm:pb-4">
                  <button onClick={() => addToCart({ id: product.id, name: product.name, price: Number(product.price), imageUrl: product.imageUrl || "", quantity: 1 })} className="malix-add-button">Add to cart <span>＋</span></button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-4 pb-14 sm:px-6 lg:px-8">
        <div className="malix-join-banner">
          <div><p className="malix-section-kicker">YOUR NEXT GREAT FIND STARTS HERE</p><h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">Make room for something better.</h2><p className="mt-2 max-w-xl text-sm leading-6 text-zinc-400">Explore the latest arrivals and discover products selected for everyday life.</p></div>
          <Link href="/new" className="malix-button-primary shrink-0">See new arrivals <span>↗</span></Link>
        </div>
      </section>
    </div>
  );
}
