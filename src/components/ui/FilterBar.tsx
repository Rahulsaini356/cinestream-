"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Search, X } from "lucide-react";
import { useState, useEffect } from "react";

export default function FilterBar({ 
  type, 
  genres = [] 
}: { 
  type: "movies" | "tv" | "watchlist"; 
  genres?: { id: number; name: string }[] 
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const currentSearch = searchParams.get("q") || "";
  const currentGenre = searchParams.get("genre") || "";
  const currentYear = searchParams.get("year") || "";
  const currentLang = searchParams.get("lang") || "";
  const currentSort = searchParams.get("sort") || (type === "watchlist" ? "desc" : "popularity.desc");
  const currentType = searchParams.get("type") || "";

  const [searchInput, setSearchInput] = useState(currentSearch);

  useEffect(() => {
    setSearchInput(currentSearch);
  }, [currentSearch]);

  const updateFilters = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    params.set("page", "1"); 
    router.push(`${pathname}?${params.toString()}`);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateFilters("q", searchInput.trim());
  };

  const years = Array.from({ length: 30 }, (_, i) => (new Date().getFullYear() - i).toString());

  return (
    <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 mb-8 bg-zinc-900/40 backdrop-blur-md p-3.5 sm:p-4 rounded-2xl border border-white/5 shadow-2xl">
      {/* Keyword Search Input for Movies & TV */}
      {(type === "movies" || type === "tv") && (
        <form onSubmit={handleSearchSubmit} className="relative w-full sm:flex-1 sm:min-w-[200px] sm:max-w-xs">
          <input
            type="search"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder={`Search ${type === "movies" ? "movies" : "shows"}...`}
            className="w-full bg-zinc-800/60 hover:bg-zinc-800 focus:bg-zinc-800 text-white text-sm font-semibold pl-9 pr-8 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:ring-2 focus:ring-accent backdrop-blur-md transition-all placeholder:text-zinc-500"
          />
          <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          {searchInput && (
            <button
              type="button"
              onClick={() => {
                setSearchInput("");
                updateFilters("q", "");
              }}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </form>
      )}

      {/* Type Filter (Watchlist Only) */}
      {type === "watchlist" && (
        <select
          value={currentType}
          onChange={(e) => updateFilters("type", e.target.value)}
          className="bg-zinc-800/60 hover:bg-zinc-800 text-white text-sm font-semibold px-4 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer backdrop-blur-md transition-all"
        >
          <option value="">All Types</option>
          <option value="movie">Movies</option>
          <option value="tv">TV Shows</option>
        </select>
      )}

      {/* Genre Filter (Movies / TV Only) */}
      {(type === "movies" || type === "tv") && (
        <select
          value={currentGenre}
          onChange={(e) => updateFilters("genre", e.target.value)}
          className="bg-zinc-800/60 hover:bg-zinc-800 text-white text-sm font-semibold px-4 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer backdrop-blur-md transition-all"
        >
          <option value="">All Genres</option>
          {genres.map((g) => (
            <option key={g.id} value={g.id.toString()}>{g.name}</option>
          ))}
        </select>
      )}

      {/* Year Filter (Movies / TV Only) */}
      {(type === "movies" || type === "tv") && (
        <select
          value={currentYear}
          onChange={(e) => updateFilters("year", e.target.value)}
          className="bg-zinc-800/60 hover:bg-zinc-800 text-white text-sm font-semibold px-4 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer backdrop-blur-md transition-all"
        >
          <option value="">All Years</option>
          {years.map((y) => (
            <option key={y} value={y}>{y}</option>
          ))}
        </select>
      )}

      {/* Language / Region Filter (Movies & TV) */}
      {(type === "movies" || type === "tv") && (
        <select
          value={currentLang}
          onChange={(e) => updateFilters("lang", e.target.value)}
          className="bg-zinc-800/60 hover:bg-zinc-800 text-white text-sm font-semibold px-4 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer backdrop-blur-md transition-all"
        >
          <option value="">All Languages</option>
          <option value="hi">🇮🇳 Hindi / Indian</option>
          <option value="en">🇺🇸 English</option>
          <option value="ko">🇰🇷 Korean</option>
          <option value="ja">🇯🇵 Japanese / Anime</option>
          <option value="es">🇪🇸 Spanish</option>
        </select>
      )}

      {/* Sort Filter */}
      <select
        value={currentSort}
        onChange={(e) => updateFilters("sort", e.target.value)}
        className="bg-zinc-800/60 hover:bg-zinc-800 text-white text-sm font-semibold px-4 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer backdrop-blur-md transition-all sm:ml-auto"
      >
        {type === "watchlist" ? (
          <>
            <option value="desc">Newest Added</option>
            <option value="asc">Oldest Added</option>
          </>
        ) : (
          <>
            <option value="popularity.desc">Most Popular</option>
            <option value="vote_average.desc">Top Rated</option>
            <option value="primary_release_date.desc">Newest Releases</option>
          </>
        )}
      </select>
    </div>
  );
}
