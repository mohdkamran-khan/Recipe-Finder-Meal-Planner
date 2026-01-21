import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  return (
    <>
      {/* Header */}
      <div className="max-w-full mx-auto flex flex-col md:flex-row items-center justify-between gap-4 p-2 m-2 mb-4">
        <h1 className="text-2xl md:text-3xl font-bold font-serif text-[#331702]">
          Recipe Finder & Meal Planner
        </h1>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSearch(query);
          }}
          className="flex items-center gap-3 w-full md:w-1/2"
        >
          <input
            className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#e46605]/50 transition"
            placeholder="Search recipes or ingredients..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <button
            type="submit"
            className="px-5 py-2 rounded-xl bg-[#331702] text-white hover:bg-[#e46605] transition"
          >
            Search
          </button>
        </form>
      </div>

      {/* Search indicator */}
      {query && (
        <p className="mt-2 ml-1 text-sm text-[#e46605]">
          Showing results for: "{query}"
        </p>
      )}
    </>
  );
}
