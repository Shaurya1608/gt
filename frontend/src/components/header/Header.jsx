// src/components/header/Header.jsx
import { LayoutGrid, BarChart3, Bell } from "lucide-react";
import { useNavigate } from "react-router-dom"; // Add this import

const Header = ({
  userName = "Destu",
  balance = 3440,
  avatarUrl,
  unreadCount = 0,
}) => {
  const navigate = useNavigate(); // Add this hook

  const handleLeaderboardClick = () => {
    navigate("/leaderboard");
  };

  return (
    <header className="px-4 sm:px-6 lg:px-8 pt-4 pb-6">
      {/* top row: app icon, stats, avatar, bell */}
      <div className="flex items-center justify-between">
        {/* app icon (4 squares) - navigates to leaderboard */}
        <button
          type="button"
          className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-linear-to-br from-cyan-400 to-yellow-400 flex items-center justify-center shadow-[0_0_12px_rgba(34,211,238,0.7)] cursor-pointer hover:shadow-[0_0_16px_rgba(34,211,238,0.9)] transition-all"
        >
          <LayoutGrid className="h-4 w-4 sm:h-5 sm:w-5 text-blue-900" />
        </button>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* dashboard / stats icon */}
          <button
            onClick={handleLeaderboardClick} 
            type="button"
            className="h-9 w-9 sm:h-10 sm:w-10 rounded-full border border-white/40 flex items-center justify-center bg-black/40 cursor-pointer hover:bg-white/10 transition-colors"
          >
            <BarChart3 className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
          </button>

          {/* profile avatar */}
          <button
          onClick={() => navigate("/profile")}
           className="relative h-9 w-9 sm:h-10 sm:w-10 cursor-pointer rounded-full border-2 border-purple-500 overflow-hidden shadow-[0_0_15px_rgba(168,85,247,0.8)] hover:shadow-[0_0_20px_rgba(168,85,247,1)] transition-all">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={userName}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="h-full w-full bg-linear-to-br from-purple-500 to-fuchsia-700" />
            )}
          </button>

          {/* notification bell */}
          <button className="relative h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-amber-400 flex items-center justify-center shadow-[0_0_10px_rgba(251,191,36,0.7)] hover:shadow-[0_0_14px_rgba(251,191,36,0.9)] transition-all">
            <Bell className="h-4 w-4 sm:h-5 sm:w-5 text-amber-900 cursor-pointer" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-red-500 border border-white" />
            )}
          </button>
        </div>
      </div>

      {/* welcome + balance inline */}
      <div className="mt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <p className="text-xs sm:text-sm text-gray-300">
          Hi! Welcome back{" "}
          <span className="font-semibold text-white">{userName}</span>
        </p>

        <div className="inline-flex items-center cursor-pointer rounded-full bg-[#050b2a] px-3 py-1 shadow-[0_0_18px_rgba(37,99,235,0.8)] border border-indigo-700 hover:shadow-[0_0_22px_rgba(37,99,235,1)] transition-all">
          <span className="text-[10px] text-sky-300 mr-2">GTC Balance</span>
          <span className="text-[10px] sm:text-xs font-semibold text-white">
            {balance} GTC
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;
