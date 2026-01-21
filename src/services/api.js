const API_KEY = import.meta.env.VITE_SPOONACULAR_API_KEY;

export const fetchRecipes = async (query) => {
  const res = await fetch(
    `https://api.spoonacular.com/recipes/complexSearch?query=${query}&number=12&addRecipeInformation=true&apiKey=${API_KEY}`,
  );
  if (!res.ok) throw new Error("Failed to fetch recipes");
  return res.json();
};

export const fetchTrendingRecipes = async () => {
  const res = await fetch(
    `https://api.spoonacular.com/recipes/random?number=12&addRecipeInformation=true&apiKey=${API_KEY}`,
  );
  if (!res.ok) {
    throw new Error("Failed to fetch trending recipes");
  }
  return res.json();
};

if (!API_KEY) {
  throw new Error("Missing Spoonacular API key");
}
