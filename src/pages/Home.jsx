import { useEffect, useState } from "react";
import { fetchRecipes, fetchTrendingRecipes } from "../services/api";
import SearchBar from "../components/SearchBar";
import RecipeCard from "../components/RecipeCard";
import RecipeModal from "../components/RecipeModal";

export default function Home() {
  const [recipes, setRecipes] = useState([]);
  const [selected, setSelected] = useState(null);
  const [isTrending, setIsTrending] = useState(true);

  useEffect(() => {
    const loadTrending = async () => {
      try {
        const data = await fetchTrendingRecipes();
        setRecipes(data.recipes || data.results);
      } catch (err) {
        console.error(err);
        setRecipes([]);
      }
    };
    loadTrending();
  }, []);

  const handleSearch = async (query) => {
    if (!query.trim()) return;
    const data = await fetchRecipes(query);
    setRecipes(data.recipes || data.results);
    setIsTrending(false);
  };

  const addFavorite = (recipe) => {
    const favs = JSON.parse(localStorage.getItem("favorites")) || [];
    if (!favs.some((f) => f.id === recipe.id)) {
      localStorage.setItem("favorites", JSON.stringify([...favs, recipe]));
    }
  };

  const addToMealPlan = (recipe, day) => {
    const stored = JSON.parse(localStorage.getItem("mealPlan")) || {};
    const updated = { ...stored, [day]: recipe };
    localStorage.setItem("mealPlan", JSON.stringify(updated));
  };

  return (
    <div className="flex-grow bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto p-4">
        {/* Search */}
        <SearchBar onSearch={handleSearch} />

        {/* Section title */}
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium text-[#e46605] tracking-wide ml-2">
            {isTrending ? "Trending Recipes" : ""}
          </h2>

          <span className="text-sm text-gray-400 mr-4 mb-1">
            {recipes.length || 0} recipes
          </span>
        </div>

        {/* Empty state */}
        {recipes.length === 0 && (
          <p className="text-center text-gray-400 mt-12">
            No recipes found. Explore exciting recipes{" "}
            <a href="/" className="text-[#e46605] hover:text-blue-500">
              here
            </a>
          </p>
        )}

        {/* Recipes grid */}
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mb-8 mt-5">
          {recipes.map((r) => (
            <RecipeCard
              key={r.id}
              recipe={r}
              onSelect={setSelected}
              onFav={addFavorite}
            />
          ))}
        </div>
      </div>

      <RecipeModal recipe={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
