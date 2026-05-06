import React, { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { GAMES_DATA, GENRES } from "../data/games";
import GameCard from "../components/GameCard";

const SORT_OPTIONS = [
  { value: "default",    label: "Default" },
  { value: "price-asc",  label: "Price: Low → High" },
  { value: "price-desc", label: "Price: High → Low" },
  { value: "rating",     label: "Top Rated" },
  { value: "title",      label: "A → Z" },
];

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
  </svg>
);

export default function Catalog() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery]   = useState("");
  const [genre, setGenre]   = useState(searchParams.get("genre") || "All");
  const [sort, setSort]     = useState("default");

  useEffect(() => {
    document.title = "Catalog — NEBULA GAMES";
    const g = searchParams.get("genre");
    if (g && GENRES.includes(g)) setGenre(g);
  }, [searchParams]);

  const filtered = useMemo(() => {
    let result = [...GAMES_DATA];

    if (genre !== "All") result = result.filter((g) => g.genre === genre);

    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter(
        (g) =>
          g.title.toLowerCase().includes(q) ||
          g.description.toLowerCase().includes(q) ||
          g.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    switch (sort) {
      case "price-asc":  result.sort((a, b) => a.price - b.price); break;
      case "price-desc": result.sort((a, b) => b.price - a.price); break;
      case "rating":     result.sort((a, b) => b.rating - a.rating); break;
      case "title":      result.sort((a, b) => a.title.localeCompare(b.title)); break;
      default: break;
    }

    return result;
  }, [query, genre, sort]);

  const handleGenre = (g) => {
    setGenre(g);
    if (g === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ genre: g });
    }
  };

  return (
    <div className="page-container">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-10">
          <p className="text-[#00f5ff] font-cyber text-xs tracking-widest uppercase mb-2">
            Browse All
          </p>
          <h1 className="font-cyber text-4xl font-bold text-white">Game Catalog</h1>
          <p className="text-gray-500 mt-2 text-sm">
            {GAMES_DATA.length} games available
          </p>
        </div>

        {/* Search + Sort */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
              <SearchIcon />
            </span>
            <input
              type="text"
              placeholder="Search games, tags..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="input-cyber w-full pl-10 pr-4"
            />
          </div>
          <div className="relative">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="input-cyber appearance-none pr-10 cursor-pointer bg-[#0d0d1a] w-full sm:w-auto"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value} className="bg-[#0d0d1a]">
                  {o.label}
                </option>
              ))}
            </select>
            <svg
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
              width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>
        </div>

        {/* Genre filter chips */}
        <div className="flex flex-wrap gap-2 mb-10">
          {GENRES.map((g) => (
            <button
              key={g}
              onClick={() => handleGenre(g)}
              className={`font-cyber text-xs tracking-wider px-4 py-1.5 rounded-full border transition-all duration-200 ${
                genre === g
                  ? "bg-[#00f5ff] border-[#00f5ff] text-[#0a0a0f] font-bold"
                  : "border-[#1a1a2e] text-gray-400 hover:border-[#00f5ff40] hover:text-[#00f5ff]"
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔭</div>
            <h3 className="font-cyber text-xl text-gray-400 mb-2">No games found</h3>
            <p className="text-gray-600 text-sm">Try a different search or genre filter</p>
            <button
              onClick={() => { setQuery(""); setGenre("All"); setSort("default"); setSearchParams({}); }}
              className="btn-cyber btn-neon mt-6 px-6 py-2.5 text-xs"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            <p className="text-gray-600 text-sm mb-6">
              Showing <span className="text-gray-300">{filtered.length}</span> result{filtered.length !== 1 ? "s" : ""}
              {genre !== "All" && <span> in <span className="text-[#00f5ff]">{genre}</span></span>}
              {query && <span> for "<span className="text-gray-300">{query}</span>"</span>}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map((game, i) => (
                <div
                  key={game.id}
                  className="animate-[fadeInUp_0.4s_ease-out_forwards]"
                  style={{ animationDelay: `${Math.min(i * 0.06, 0.4)}s`, opacity: 0 }}
                >
                  <GameCard game={game} />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
