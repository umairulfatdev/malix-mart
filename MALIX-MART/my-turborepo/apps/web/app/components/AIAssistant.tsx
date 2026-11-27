"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useCart } from "../../context/CartContext";

type Message = {
  id: string;
  role: "user" | "ai";
  text: string;
  products?: any[];
  suggestions?: string[];
  actionLink?: { label: string; href: string };
};

type AIResponse = {
  text: string;
  products?: any[];
  suggestions?: string[];
  actionLink?: { label: string; href: string };
};

export default function AIAssistant() {
  const { addToCart } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init",
      role: "ai",
      text: "👋 Assalam-o-Alaikum! Main MALIX MART AI Shopping Assistant hoon. Main aapki kya madad kar sakta hoon?",
      suggestions: [
        "📱 Smartphones Under Rs 100k",
        "🔥 Today's Best Deals",
        "🎧 Gaming Headphones",
        "🚚 Free Delivery & COD Info",
        "📦 Track My Order",
      ],
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [addedProductId, setAddedProductId] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const processAIQuery = async (query: string): Promise<AIResponse> => {
    const q = query.toLowerCase().trim();

    // 1. Greetings
    if (/^(hi|hello|salam|assalam|hey|hy|hlo|kese ho|kaise ho)$/i.test(q) || q.includes("assalam") || q.includes("salam")) {
      return {
        text: "Walaikum Assalam! Main aapka personal MALIX MART AI Assistant hoon. Main aapko 1000+ products dhoondnay, deals, order tracking ya delivery info mein help kar sakta hoon. Aap kya dhoondna chahte hain?",
        suggestions: ["📱 Best Mobiles", "⚡ Hot Deals", "🚚 Shipping Policy", "🎮 Gaming Gear"],
      };
    }

    // 2. Shipping / Delivery / Payment Methods
    if (
      q.includes("shipping") ||
      q.includes("delivery") ||
      q.includes("cod") ||
      q.includes("cash on delivery") ||
      q.includes("payment") ||
      q.includes("easypaisa") ||
      q.includes("jazzcash")
    ) {
      return {
        text: "🚚 **MALIX MART Delivery & Payment Guide:**\n• **Free Shipping:** Rs. 2,999 se ziyaada ke tamaam orders par FREE delivery!\n• **Delivery Time:** 2-4 business days nationwide.\n• **Payment Methods:** Cash on Delivery (COD), EasyPaisa, JazzCash & Credit/Debit Cards accepted.",
        suggestions: ["🔥 Today's Deals", "🛍️ View Cart", "📦 Track Order"],
      };
    }

    // 3. Return & Refund Policy
    if (q.includes("return") || q.includes("refund") || q.includes("policy") || q.includes("warranty")) {
      return {
        text: "🔄 **7-Day Guarantee & Returns:**\n• Agar product damaged, wrong, ya defective ho to 7 din ke andar 100% free replacement ya refund milta hai.\n• Support Email: **support@malixmart.pk**",
        suggestions: ["📞 Contact Support", "🛍️ Browse Catalog"],
      };
    }

    // 4. Order Tracking help
    if (q.includes("track") || q.includes("order status") || q.includes("kahan hai my order")) {
      return {
        text: "📦 **Order Live Tracking:**\nAap apna Order ID (e.g. 12345) enter kar ke live status dekh sakte hain.",
        actionLink: { label: "Go to Live Order Tracker →", href: "/track-order" },
        suggestions: ["📱 Browse Mobiles", "🔥 Hot Deals"],
      };
    }

    // 5. Budget or Price search parser (e.g., "under 50000" or "under 100k")
    let maxPriceFilter: number | null = null;
    const priceMatch = q.match(/(?:under|below|less than|kam|tak)\s*(?:rs\.?|pkr)?\s*(\d+)\s*(k)?/i);
    if (priceMatch) {
      let val = parseInt(priceMatch[1] || "0", 10);
      if (priceMatch[2]?.toLowerCase() === "k") val *= 1000;
      if (val > 0) maxPriceFilter = val;
    }

    // 6. Product Search Query from Database
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
      let items = await res.json();

      if (Array.isArray(items)) {
        if (maxPriceFilter) {
          items = items.filter((p: any) => p.price <= maxPriceFilter!);
        }

        if (items.length > 0) {
          const topMatches = items.slice(0, 3);
          return {
            text: `🔎 Aap ke liye top ${topMatches.length} matching products mil gaye:`,
            products: topMatches,
            suggestions: ["⚡ Daily Deals", "📱 Electronics", "👕 Fashion"],
          };
        }
      }

      // Fallback Search if no direct match
      return {
        text: `Aap ki query "${query}" ke mutabiq catalog explore karein. Humare pas 1000+ premium products in-stock hain!`,
        actionLink: { label: "Browse All 1000+ Products →", href: "/shop" },
        suggestions: ["⚡ Today's Deals", "📱 Smartphones", "🎮 Gaming"],
      };
    } catch {
      return {
        text: "Main aapke query ko process kar raha hoon. Aap /shop par tamaam products explore kar sakte hain!",
        actionLink: { label: "Explore Shop →", href: "/shop" },
        suggestions: ["🛍️ Shop All Products"],
      };
    }
  };

  const handleSend = async (textToSend?: string) => {
    const userQuery = textToSend || input;
    if (!userQuery.trim()) return;

    const userMsgId = "msg_" + Date.now();
    setMessages((prev) => [...prev, { id: userMsgId, role: "user", text: userQuery }]);
    if (!textToSend) setInput("");
    setIsTyping(true);

    const response: AIResponse = await processAIQuery(userQuery);
    setIsTyping(false);

    setMessages((prev) => [
      ...prev,
      {
        id: "ai_" + Date.now(),
        role: "ai",
        text: response.text,
        products: response.products,
        suggestions: response.suggestions,
        actionLink: response.actionLink,
      },
    ]);
  };

  const startVoiceInput = () => {
    if (!("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
      alert("Voice search aapke browser par available nahi hai.");
      return;
    }

    try {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = "en-US";
      recognition.interimResults = false;

      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onerror = () => setIsListening(false);

      recognition.onresult = (event: any) => {
        const spokenText = event.results[0][0].transcript;
        setInput(spokenText);
        handleSend(spokenText);
      };

      recognition.start();
    } catch {
      setIsListening(false);
    }
  };

  const handleAddToCart = (product: any) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: Number(product.price),
      imageUrl: product.imageUrl || "",
      quantity: 1,
    });
    setAddedProductId(product.id);
    setTimeout(() => setAddedProductId(null), 2000);
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-[#e8c36a] to-[#c3943d] text-black rounded-full shadow-2xl flex items-center justify-center text-2xl z-50 hover:scale-110 active:scale-95 transition border-2 border-black/30"
        aria-label="MALIX AI Assistant"
      >
        🤖
      </button>

      {/* AI Chat Drawer Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-3 sm:right-6 w-[92vw] sm:w-[400px] h-[530px] bg-[#0d0d0d] border border-[#e8c36a]/40 rounded-3xl shadow-2xl flex flex-col z-50 overflow-hidden backdrop-blur-2xl animate-in slide-in-from-bottom-5">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#e8c36a] to-[#c3943d] text-black p-4 font-black flex justify-between items-center shadow-lg">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-black/10 flex items-center justify-center text-xl">
                🤖
              </div>
              <div>
                <h3 className="text-sm font-black leading-tight">MALIX Smart AI</h3>
                <p className="text-[10px] opacity-80 font-bold leading-tight flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-green-700 animate-pulse"></span> Online Shopping Assistant
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setMessages([messages[0]!])}
                title="Clear Chat"
                className="text-xs font-bold bg-black/10 hover:bg-black/20 px-2 py-1 rounded-lg transition"
              >
                Clear
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-full bg-black/10 hover:bg-black/20 text-black font-bold flex items-center justify-center transition"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs">
            {messages.map((m) => (
              <div key={m.id} className="space-y-2">
                <div
                  className={`p-3.5 rounded-2xl max-w-[88%] leading-relaxed ${
                    m.role === "user"
                      ? "bg-[#e8c36a] text-black font-bold ml-auto rounded-br-none shadow"
                      : "bg-[#181818] text-zinc-200 border border-white/[.08] mr-auto rounded-bl-none shadow"
                  }`}
                >
                  <p className="whitespace-pre-line">{m.text}</p>

                  {/* Action Link Button if available */}
                  {m.actionLink && (
                    <div className="mt-3 pt-2 border-t border-white/[.1]">
                      <Link
                        href={m.actionLink.href}
                        onClick={() => setIsOpen(false)}
                        className="inline-block bg-[#e8c36a] text-black font-extrabold px-3 py-1.5 rounded-lg text-xs hover:brightness-110 transition shadow"
                      >
                        {m.actionLink.label}
                      </Link>
                    </div>
                  )}
                </div>

                {/* Recommended Products Cards inside Chat */}
                {m.products && m.products.length > 0 && (
                  <div className="space-y-2 my-2.5 pl-1">
                    {m.products.map((p) => (
                      <div
                        key={p.id}
                        className="bg-[#161616] border border-white/[.1] p-3 rounded-2xl flex items-center justify-between gap-3 hover:border-[#e8c36a] transition shadow-md"
                      >
                        <div className="flex items-center gap-2.5 overflow-hidden">
                          <div className="w-12 h-12 bg-[#222] rounded-xl flex items-center justify-center shrink-0 border border-white/[.08] overflow-hidden p-1">
                            {p.imageUrl ? (
                              <img src={p.imageUrl} alt={p.name} className="w-full h-full object-contain" />
                            ) : (
                              <span className="text-xl">📦</span>
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="font-bold text-white text-xs truncate">{p.name}</p>
                            <p className="text-[#e8c36a] font-black text-xs mt-0.5">
                              Rs. {Number(p.price).toLocaleString("en-PK")}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-col gap-1 shrink-0">
                          <button
                            onClick={() => handleAddToCart(p)}
                            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition ${
                              addedProductId === p.id
                                ? "bg-green-500 text-white"
                                : "bg-[#e8c36a] text-black hover:brightness-110"
                            }`}
                          >
                            {addedProductId === p.id ? "✓ Added" : "🛒 + Cart"}
                          </button>
                          <Link
                            href={`/product/${p.id}`}
                            onClick={() => setIsOpen(false)}
                            className="text-[10px] text-zinc-400 hover:text-[#e8c36a] text-center font-semibold"
                          >
                            View →
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Suggestion Chips */}
                {m.suggestions && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {m.suggestions.map((s, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSend(s.replace(/^[^\w]+/, ""))}
                        className="bg-[#1c1c1c] text-zinc-300 hover:text-[#e8c36a] hover:bg-[#252525] border border-white/[.08] px-3 py-1.5 rounded-full text-[11px] font-semibold transition"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="bg-[#181818] text-zinc-400 p-3 rounded-2xl rounded-bl-none w-max border border-white/[.08] text-xs flex items-center gap-1.5">
                <span className="w-2 h-2 bg-[#e8c36a] rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-[#e8c36a] rounded-full animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-2 h-2 bg-[#e8c36a] rounded-full animate-bounce [animation-delay:0.4s]"></span>
                <span className="text-[10px] text-zinc-500 ml-1">MALIX AI is typing...</span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Chat Input Bar with Voice Button */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 border-t border-white/[.08] bg-[#121212] flex items-center gap-2"
          >
            <button
              type="button"
              onClick={startVoiceInput}
              className={`p-2.5 rounded-xl border transition text-sm ${
                isListening
                  ? "bg-red-500/20 text-red-400 border-red-500 animate-pulse"
                  : "bg-[#1c1c1c] border-white/[.1] text-zinc-400 hover:text-[#e8c36a]"
              }`}
              title="Speak to MALIX AI"
            >
              🎙️
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={isListening ? "Listening... Speak now!" : "Ask MALIX AI (e.g. phones under 50k)..."}
              className="flex-1 bg-[#1c1c1c] border border-white/[.1] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-[#e8c36a] outline-none"
            />
            <button
              type="submit"
              className="bg-[#e8c36a] text-black px-4 py-2.5 rounded-xl font-extrabold text-sm hover:brightness-110 transition shrink-0"
            >
              ➔
            </button>
          </form>
        </div>
      )}
    </>
  );
}
