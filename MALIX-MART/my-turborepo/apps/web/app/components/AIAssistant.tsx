"use client";
import { useState } from "react";

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: string, text: string}[]>([
    { role: "ai", text: "Hi! I'm your AI shopping assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setMessages([...messages, { role: "user", text: input }]);
    setInput("");
    setTimeout(() => {
      setMessages(prev => [...prev, { role: "ai", text: "I'm still learning! For now, try browsing our categories or use the search bar." }]);
    }, 800);
  };

  return (
    <>
      <button onClick={() => setIsOpen(!isOpen)} className="fixed bottom-6 right-6 w-14 h-14 bg-[#e8c36a] text-black rounded-full shadow-lg flex items-center justify-center text-2xl z-50 hover:scale-110 transition">
        🤖
      </button>
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 h-96 bg-[#111] border border-[#e8c36a]/30 rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden">
          <div className="bg-[#e8c36a] text-black p-3 font-bold flex justify-between items-center">
            <span>AI Assistant</span>
            <button onClick={() => setIsOpen(false)}>✕</button>
          </div>
          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`p-2 rounded-lg text-sm max-w-[80%] ${m.role === 'user' ? 'bg-[#e8c36a] text-black ml-auto' : 'bg-[#191919] text-zinc-300'}`}>{m.text}</div>
            ))}
          </div>
          <form onSubmit={handleSend} className="p-3 border-t border-white/[.08] flex gap-2">
            <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask something..." className="flex-1 bg-[#191919] border border-white/[.1] rounded-lg p-2 text-sm text-white focus:border-[#e8c36a] outline-none" />
            <button type="submit" className="bg-[#e8c36a] text-black px-3 rounded-lg font-bold">→</button>
          </form>
        </div>
      )}
    </>
  );
}