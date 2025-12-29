// src/components/navigation/BottomNav.jsx
import { NavLink } from "react-router-dom";
import { Home, Rocket, MessagesSquare, Gift } from "lucide-react";

const baseItem =
  "flex-1 flex flex-col items-center justify-center gap-1 text-[11px]";

const BottomNav = () => {
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-105 h-16 bg-white text-gray-500 flex border-t border-gray-200 z-20">
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          `${baseItem} ${
            isActive ? "text-purple-600 font-semibold" : "text-gray-500"
          }`
        }
      >
        <Home className="h-5 w-5" strokeWidth={1.7} />
        <span>Home</span>
      </NavLink>

      <NavLink
        to="/missions"
        className={({ isActive }) =>
          `${baseItem} ${
            isActive ? "text-purple-600 font-semibold" : "text-gray-500"
          }`
        }
      >
        <Rocket className="h-5 w-5" strokeWidth={1.7} />
        <span>Missions</span>
      </NavLink>

      <NavLink
        to="/connect"
        className={({ isActive }) =>
          `${baseItem} ${
            isActive ? "text-purple-600 font-semibold" : "text-gray-500"
          }`
        }
      >
        <MessagesSquare className="h-5 w-5" strokeWidth={1.7} />
        <span>Connect</span>
      </NavLink>

      <NavLink
        to="/rewards"
        className={({ isActive }) =>
          `${baseItem} ${
            isActive ? "text-purple-600 font-semibold" : "text-gray-500"
          }`
        }
      >
        <Gift className="h-5 w-5" strokeWidth={1.7} />
        <span>Rewards</span>
      </NavLink>
    </nav>
  );
};

export default BottomNav;
