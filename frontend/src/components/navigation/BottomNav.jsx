import { NavLink } from "react-router-dom";
import { Home, Rocket, MessagesSquare, Gift } from "lucide-react";

const items = [
  { to: "/", label: "Home", icon: Home },
  { to: "/missions", label: "Missions", icon: Rocket },
  { to: "/connect", label: "Connect", icon: MessagesSquare },
  { to: "/rewards", label: "Rewards", icon: Gift },
];

const BottomNav = () => {
  return (
    <nav
      className="
        fixed bottom-3 left-1/2 -translate-x-1/2
        w-[92%] sm:w-[95%] md:w-[98%] max-w-sm sm:max-w-md md:max-w-2xl lg:max-w-4xl
        h-16 sm:h-20 rounded-3xl
        bg-black/80 backdrop-blur-xl
        border border-white/10
        shadow-[0_0_15px_rgba(0,0,0,0.6)]
        flex justify-between
        px-2 sm:px-4
        z-30
      "
    >
      {items.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === "/"}
          className="relative flex-1 flex items-center justify-center"
        >
          {({ isActive }) => (
            <div className="relative flex flex-col items-center justify-center">

              {/* ACTIVE GLOW PILL */}
              <div
                className={`
                  absolute -top-1.5
                  h-7 w-7
                  rounded-2xl
                  bg-linear-to-br from-purple-500 to-fuchsia-500
                  shadow-[0_0_18px_rgba(168,85,247,0.9)]
                  transition-all duration-300
                  ${isActive ? "opacity-100 scale-100" : "opacity-0 scale-75"}
                `}
              />

              {/* ICON */}
              <Icon
                strokeWidth={1.7}
                className={`
                  mb-1
                  relative z-10
                  h-4 w-4 sm:h-5 sm:w-5
                  transition-all duration-300
                  ${isActive ? "scale-105 text-white" : "opacity-70 text-gray-400"}
                `}
              />

              {/* LABEL */}
              <span
                className={`
                  text-[10px] mt-0.5 relative z-10
                  transition-all duration-300
                  ${isActive ? "opacity-100 text-white" : "opacity-60 text-gray-400"}
                `}
              >
                {label}
              </span>

            </div>
          )}
        </NavLink>
      ))}
    </nav>
  );
};

export default BottomNav;
