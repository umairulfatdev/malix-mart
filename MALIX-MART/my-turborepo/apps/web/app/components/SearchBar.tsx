"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (query.length > 0) {
      fetch(`/api/search/suggestions?q=${query}`)
        .then((res) => res.json())
        .then((data) => {
          setSuggestions(Array.isArray(data) ? data : []);
          setShowDropdown(true);
        })
        .catch((err) => console.log(err));
    } else {
      setSuggestions([]);
      setShowDropdown(false);
    }
  }, [query]);

  const handleSearch = (e?: React.FormEvent, searchQuery?: string) => {
    if (e) e.preventDefault();
    const finalQuery = searchQuery || query;
    if (finalQuery.trim()) {
      setShowDropdown(false);
      router.push(`/search?q=${encodeURIComponent(finalQuery.trim())}`);
    }
  };

  const startVoiceSearch = () => {
    if (!("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
      alert("Voice search aap ke browser par supported nahi hai.");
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
        setQuery(spokenText);
        handleSearch(undefined, spokenText);
      };

      recognition.start();
    } catch (err) {
      setIsListening(false);
    }
  };

  return (
    <div className="relative w-full">
      <form onSubmit={handleSearch} className="flex relative w-full items-center">
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => { if (query.length > 0) setShowDropdown(true); }}
          onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
          placeholder={isListening ? "Listening... Speak now!" : "Search for 1000+ products..."}
          className={`w-full bg-[#1f1f1f] text-white pl-4 pr-24 py-2.5 rounded-full focus:outline-none focus:ring-2 focus:ring-[#f5c518] border border-[#2a2a2a] text-xs sm:text-sm transition ${
            isListening ? "ring-2 ring-red-500 animate-pulse placeholder-red-400" : ""
          }`}
        />

        <div className="absolute right-0 top-0 h-full flex items-center pr-1 gap-1">
          {/* Voice Search Button */}
          <button
            type="button"
            onClick={startVoiceSearch}
            className={`p-2 rounded-full transition text-sm ${
              isListening ? "text-red-500 animate-bounce" : "text-gray-400 hover:text-[#f5c518]"
            }`}
            title="Voice Search"
          >
            🎙️
          </button>

          {/* Search Submit Button */}
          <button
            type="submit"
            className="bg-[#f5c518] text-black px-4 sm:px-5 h-full rounded-r-full font-extrabold text-xs hover:bg-[#d4a911] transition flex items-center gap-1"
          >
            🔍 <span className="hidden sm:inline">Search</span>
          </button>
        </div>
      </form>

      {/* Search Dropdown Suggestions */}
      {showDropdown && suggestions.length > 0 && (
        <div className="absolute top-full left-0 w-full mt-2 bg-[#0a0a0a] border border-[#f5c518]/50 rounded-2xl shadow-2xl z-50 overflow-hidden backdrop-blur-xl">
          <div className="px-4 py-2 bg-[#141414] text-[10px] font-bold text-[#f5c518] uppercase tracking-wider border-b border-white/[.08]">
            Instant Matches ({suggestions.length})
          </div>
          <ul>
            {suggestions.map((item: any) => (
              <li key={item.id}>
                <Link 
                  href={`/product/${item.id}`}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-[#1f1f1f] transition text-white text-xs border-b border-white/[.04] last:border-0"
                >
                  <div className="w-9 h-9 bg-[#1f1f1f] rounded-lg flex items-center justify-center overflow-hidden shrink-0 border border-white/[.08]">
                    {item.imageUrl ? (
                      <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-[#f5c518] text-base">📦</span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-white truncate">{item.name}</p>
                    <p className="text-zinc-400 text-[10px] uppercase font-semibold">{item.category}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
