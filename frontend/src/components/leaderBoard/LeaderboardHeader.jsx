import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const LeaderboardHeader = ({ balance = 3440 }) => {

  const navigate = useNavigate();

  // ⭐ shared avatar state
  const [avatarUrl, setAvatarUrl] = useState(
    localStorage.getItem("avatarUrl")
  );

  // load avatar when component mounts
  useEffect(() => {
    setAvatarUrl(localStorage.getItem("avatarUrl"));
  }, []);

  // auto-update when user returns from Profile page
  useEffect(() => {
    const handleFocus = () => {
      setAvatarUrl(localStorage.getItem("avatarUrl"));
    };

    window.addEventListener("focus", handleFocus);
    return () => window.removeEventListener("focus", handleFocus);
  }, []);

  return (
    <header className="px-3 sm:px-4 md:px-6 pt-3 pb-2 bg-black text-white">
      <div className="flex items-center justify-between gap-2">

        {/* back */}
        <button
          onClick={() => navigate(-1)}
          className="h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition"
        >
          <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>

        {/* middle row */}
        <div className="flex-1 flex items-center justify-center gap-1 sm:gap-2 overflow-x-auto">

          <div className="inline-flex items-center rounded-full bg-linear-to-r from-purple-500 to-purple-400 px-2.5 py-1 shadow-[0_0_12px_rgba(168,85,247,0.8)] text-[9px] sm:text-[10px] whitespace-nowrap flex-shrink-0">
            <span className="font-semibold text-white">{balance} GTC</span>
          </div>

          {["Rewards", "Shop", "Treasure"].map((label) => (
            <button
              key={label}
              className="relative rounded-full bg-linear-to-b from-cyan-300 to-cyan-400 px-2 sm:px-3 py-1 text-[8px] sm:text-[9px] text-gray-800 font-semibold shadow-md hover:shadow-lg transition flex-shrink-0"
            >
              <span>{label}</span>
              <span className="absolute -top-1 -right-1 h-3 w-3 sm:h-3.5 sm:w-3.5 rounded-full bg-orange-400 text-[7px] sm:text-[8px] flex items-center justify-center text-white font-bold">
                +
              </span>
            </button>
          ))}
        </div>

        {/* ⭐ synced avatar */}
        <button
          className="h-8 w-8 sm:h-9 sm:w-9 rounded-full border-2 border-white/60 overflow-hidden flex-shrink-0 hover:border-white transition"
          onClick={() => navigate("/profile")}
        >
          {avatarUrl ? (
            <img
              src={avatarUrl}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full bg-linear-to-br from-pink-400 via-purple-400 to-cyan-300" />
          )}
        </button>

      </div>
    </header>
  );
};

export default LeaderboardHeader;
