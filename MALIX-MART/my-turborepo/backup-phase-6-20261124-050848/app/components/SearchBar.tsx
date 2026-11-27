"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (query.length > 0) {
      // Database se suggestions fetch karein
      fetch(`/api/search/suggestions?q=${query}`)
        .then((res) => res.json())
        .then((data) => {
          setSuggestions(data);
          setShowDropdown(true);
        })
        .catch((err) => console.log(err));
    } else {
      setSuggestions([]);
      setShowDropdown(false);
    }
  }, [query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setShowDropdown(false);
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div className="relative w-full">
      <form onSubmit={handleSearch} className="flex relative w-full">
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => { if (query.length > 0) setShowDropdown(true); }}
          onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
          placeholder="Search for products..." 
          className="w-full bg-[#1f1f1f] text-white px-4 py-2.5 rounded-full focus:outline-none focus:ring-1 focus:ring-[#f5c518] border border-[#2a2a2a]"
        />
        <button type="submit" className="absolute right-0 top-0 h-full bg-[#f5c518] text-black px-6 rounded-r-full font-bold flex items-center justify-center">
          🔍
        </button>
      </form>

      {/* Search Dropdown Suggestions */}
      {showDropdown && suggestions.length > 0 && (
        <div className="absolute top-full left-0 w-full mt-2 bg-[#0a0a0a] border border-[#f5c518] rounded-xl shadow-2xl z-50 overflow-hidden">
          <ul>
            {suggestions.map((item: any) => (
              <li key={item.id}>
                <Link 
                  href={`/product/${item.id}`}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-[#1f1f1f] transition text-white text-sm"
                >
                  <div className="w-10 h-10 bg-[#1f1f1f] rounded flex items-center justify-center overflow-hidden">
                    {item.imageUrl ? (
                      <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-[#f5c518]">📦</span>
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-white">{item.name}</p>
                    <p className="text-[#a1a1aa] text-xs">{item.category}</p>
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