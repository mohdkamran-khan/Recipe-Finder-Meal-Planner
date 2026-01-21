export default function RecipeCard({ recipe, onSelect, onFav }) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-200 overflow-hidden group">
      {/* Image */}
      <div className="overflow-hidden">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-sm font-medium text-gray-800 line-clamp-2">
          {recipe.title}
        </h3>

        <div className="flex items-center justify-between mt-4">
          <button
            onClick={() => onSelect(recipe)}
            className="text-sm font-medium text-[#e46605] hover:text-[#331702 ] transition"
          >
            View
          </button>

          <button
            onClick={() => onSelect({ ...recipe, openPlanner: true })}
            className="text-sm text-[#331702] hover:text-[#e46605]"
          >
            Plan
          </button>

          <button
            onClick={() => onFav(recipe)}
            className="text-lg text-red-500 hover:scale-110 transition-transform"
            aria-label="Add to favorites"
          >
            ❤
          </button>
        </div>
      </div>
    </div>
  );
}