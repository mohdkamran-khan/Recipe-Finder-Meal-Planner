import { NavLink } from "react-router-dom";
import mealpng from "../assets/mealpreppro.png";

export default function Navbar() {
  return (
    <nav className="bg-[#190b01] text-white flex items-center p-4">
      <div className="w-full mx-auto flex items-center px-4">
        {/* Logo */}
        <img src={mealpng} alt="Meal Prep Pro" className="h-10 w-10 mr-6" />

        {/* Links */}
        <NavLink
          to="/"
          className={({ isActive }) =>
            `mr-4 text-md font-light transition ${
              isActive ? "text-[#FF760E]" : "hover:text-[#FF760E]"
            }`
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/favorites"
          className={({ isActive }) =>
            `mr-4 text-md font-light transition ${
              isActive ? "text-[#FF760E]" : "hover:text-[#FF760E]"
            }`
          }
        >
          Favorites
        </NavLink>

        <NavLink
          to="/planner"
          className={({ isActive }) =>
            `text-md font-light transition ${
              isActive ? "text-[#FF760E]" : "hover:text-[#FF760E]"
            }`
          }
        >
          Planner
        </NavLink>
      </div>
    </nav>
  );
}
