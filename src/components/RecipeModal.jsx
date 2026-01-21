import { useEffect } from "react";

export default function RecipeModal({ recipe, onClose }) {
  if (!recipe) return null;

  useEffect(() => {
    const handleEsc = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 overflow-y-auto py-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white max-w-2xl w-full rounded-2xl shadow-xl mx-auto overflow-hidden animate-scaleIn"
      >
        {/* Header */}
        <div className="flex justify-between items-start p-4 border-b">
          <h2 className="text-lg font-light text-[#FF760E]">{recipe.title}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-[#FF760E] text-3xl leading-none"
          >
            ×
          </button>
        </div>

        {/* Image */}
        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-56 object-cover"
        />

        {/* Overview */}
        <div className="flex gap-6 px-5 py-3 text-sm text-gray-600 border-b">
          {recipe.readyInMinutes && (
            <span className="font-semibold text-gray-800">
              ⏱ {recipe.readyInMinutes} mins
            </span>
          )}
          {recipe.servings && (
            <span className="font-semibold text-gray-800">
              🍽 Serves {recipe.servings}
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-5 space-y-6 max-h-[45vh] overflow-y-auto text-sm text-gray-700">
          {/* Summary */}
          {recipe.summary && (
            <div
              className="prose prose-sm max-w-none text-gray-700"
              dangerouslySetInnerHTML={{ __html: recipe.summary }}
            />
          )}

          {/* Ingredients */}
          {recipe.extendedIngredients && (
            <div>
              <h3 className="font-medium text-gray-800 mb-2">Ingredients</h3>
              <ul className="list-disc list-inside space-y-1">
                {recipe.extendedIngredients.map((ing) => (
                  <li key={ing.id}>{ing.original}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Nutrition */}
          {recipe.nutrition?.nutrients && (
            <div>
              <h3 className="font-medium text-gray-800 mb-2">
                Nutrition (per serving)
              </h3>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {recipe.nutrition.nutrients.slice(0, 6).map((n) => (
                  <div
                    key={n.name}
                    className="flex justify-between bg-gray-100 px-3 py-2 rounded"
                  >
                    <span>{n.name}</span>
                    <span className="font-semibold text-gray-800">
                      {n.amount}
                      {n.unit}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Meal Planner */}
          <div>
            <h3 className="font-medium text-gray-800 mb-2">Add to Meal Plan</h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
              ].map((day) => (
                <button
                  key={day}
                  onClick={() => {
                    const plan =
                      JSON.parse(localStorage.getItem("mealPlan")) || {};
                    plan[day] = recipe;
                    localStorage.setItem("mealPlan", JSON.stringify(plan));
                    onClose();
                  }}
                  className="text-sm px-3 py-2 border rounded hover:bg-[#e46605] hover:text-white transition"
                >
                  {day}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end p-4 border-t">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#331702] text-white hover:bg-[#e46605] transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}