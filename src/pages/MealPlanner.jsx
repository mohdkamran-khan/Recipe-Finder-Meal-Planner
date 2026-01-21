import { useEffect, useState } from "react";
import RecipeModal from "../components/RecipeModal";

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function MealPlanner() {
  const [mealPlan, setMealPlan] = useState({});
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("mealPlan")) || {};
    setMealPlan(stored);
  }, []);

  const removeMeal = (day) => {
    const updated = { ...mealPlan, [day]: null };
    setMealPlan(updated);
    localStorage.setItem("mealPlan", JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto p-4">
        <h2 className="text-lg font-medium text-[#e46605] mb-6">
          Weekly Meal Planner
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DAYS.map((day) => (
            <div key={day} className="bg-white rounded-2xl shadow-sm p-4">
              <h3 className="font-medium text-gray-800 mb-3">{day}</h3>

              {mealPlan[day] ? (
                <>
                  <img
                    src={mealPlan[day].image}
                    alt={mealPlan[day].title}
                    className="w-full h-32 object-cover rounded"
                  />
                  <p className="text-sm font-medium mt-2">
                    {mealPlan[day].title}
                  </p>

                 {/* Buttons */}
                  <div className="flex justify-between items-center mt-2">
                  <button
                    onClick={() => removeMeal(day)}
                    className="mt-3 text-sm text-red-500 hover:text-red-600"
                  >
                    Remove
                  </button>

                  <button
                      onClick={() => setSelected(mealPlan[day])}
                      className="text-sm text-[#331702] hover:text-[#e46605] transition"
                    >
                      View
                    </button>
                    </div>
                </>
              ) : (
                <p className="text-sm text-gray-400">No meal planned</p>
              )}
            </div>
          ))}
        </div>
      </div>
      <RecipeModal recipe={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
