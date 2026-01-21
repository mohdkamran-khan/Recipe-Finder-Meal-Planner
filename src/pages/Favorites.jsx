import { useEffect, useState } from "react";
import RecipeModal from "../components/RecipeModal";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(stored);
  }, []);

  const removeFavorite = (id) => {
    const updated = favorites.filter((r) => r.id !== id);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <h2 className="text-lg font-medium text-[#e46605] mb-6 mt-4">
          Your Favorites
        </h2>

        {favorites.length === 0 ? (
          <p className="text-gray-400 text-center mt-20">
            No favorites added yet
          </p>
        ) : (
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {favorites.map((r) => (
              <div
                key={r.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-200 overflow-hidden group"
              >
                <img
                  src={r.image}
                  alt={r.title}
                  className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
                />

                <div className="p-4">
                  <p className="text-sm font-medium text-gray-800 line-clamp-2">
                    {r.title}
                  </p>

                  <div className="flex justify-between items-center mt-4">
                    
                    {/* View */}
                    <button
                      onClick={() => setSelected(r)}
                      className="text-sm text-[#331702] hover:text-[#e46605] transition"
                    >
                      View
                    </button>

                    {/* Delete */}
                    <button
                      onClick={() => removeFavorite(r.id)}
                      className="text-sm text-red-500 hover:text-red-600 transition"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <RecipeModal recipe={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
