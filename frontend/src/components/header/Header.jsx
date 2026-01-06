import { LayoutGrid, BarChart3, Bell } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Header = ({
  userName = "Destu",
  balance = 3440,
  avatarUrl,
  unreadCount = 0,
  xp,
  xpMax,
  level,
}) => {
  const navigate = useNavigate();

  const handleLeaderboardClick = () => navigate("/leaderboard");

  // fallback values
  const xpValue = Number(xp ?? localStorage.getItem("xp") ?? 3800);
  const xpMaxValue = Number(xpMax ?? localStorage.getItem("xpMax") ?? 5000);
  const levelValue = Number(level ?? localStorage.getItem("level") ?? 7);

  const progressPercent = Math.max(
    0,
    Math.min(100, Math.round((xpValue / Math.max(1, xpMaxValue)) * 100))
  );

  return (
    <header className="px-4 sm:px-6 lg:px-8 pt-4 pb-4">

      {/* ─────────────────────────────────────
          TOP ROW — ICONS / PROFILE / NOTIFS
      ───────────────────────────────────── */}
      <div className="flex items-center justify-between">

        <button
          type="button"
          className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-linear-to-br from-cyan-400 to-yellow-400
          flex items-center justify-center shadow-[0_0_12px_rgba(34,211,238,0.7)]
          hover:shadow-[0_0_16px_rgba(34,211,238,0.9)] transition-all"
        >
          <LayoutGrid className="h-4 w-4 sm:h-5 sm:w-5 text-blue-900" />
        </button>

        <div className="flex items-center gap-2 sm:gap-3">

          {/* Leaderboard */}
          <button
            onClick={handleLeaderboardClick}
            className="h-9 w-9 sm:h-10 sm:w-10 rounded-full border border-white/40
            flex items-center justify-center bg-black/40 hover:bg-white/10 transition"
          >
            <BarChart3 className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
          </button>

          {/* Profile */}
          <button
            onClick={() => navigate("/profile")}
            className="relative h-9 w-9 sm:h-10 sm:w-10 rounded-full overflow-hidden
            border-2 border-purple-500 shadow-[0_0_14px_rgba(168,85,247,0.8)]
            hover:shadow-[0_0_18px_rgba(168,85,247,1)] transition-all"
          >
            {avatarUrl ? (
              <img src={avatarUrl} alt={userName} className="h-full w-full object-cover" />
            ) : (
              <div className="h-full w-full bg-linear-to-br from-purple-500 to-fuchsia-700" />
            )}
          </button>

          {/* Notifications */}
          <button className="relative h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-amber-400
          flex items-center justify-center shadow-[0_0_10px_rgba(251,191,36,0.7)]
          hover:shadow-[0_0_14px_rgba(251,191,36,0.9)] transition">
            <Bell className="h-4 w-4 sm:h-5 sm:w-5 text-amber-900" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-red-500 border border-white" />
            )}
          </button>
        </div>
      </div>

      {/* ─────────────────────────────────────
          BALANCE (same for all screens)
      ───────────────────────────────────── */}
      <div className=" flex justify-between mt-2">
      <div className="mt-3 flex">
        <div className="inline-flex items-center rounded-full bg-[#050b2a]
        px-3 py-1 border border-indigo-700 shadow-[0_0_14px_rgba(37,99,235,0.8)]">
          <span className="text-[10px] text-sky-300 mr-2">GTC Balance</span>
          <span className="text-[10px] sm:text-xs font-semibold text-white">
            {balance} GTC
          </span>
        </div>
      </div>

      <div className="hidden sm:block mt-3">
        <div className="bg-black/60 backdrop-blur-sm border border-purple-500/20 rounded-2xl px-3 py-2">

          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-2">
              <div className="px-2 py-0.5 rounded-full bg-linear-to-br from-purple-600 to-indigo-600
              text-[10px] font-bold text-white">
                LV {levelValue}
              </div>

              <p className="text-[10px] text-gray-300">
                XP {xpValue}/{xpMaxValue}
              </p>
            </div>

            <span className="text-[10px] text-gray-400">Daily</span>
          </div>

          <div className="w-56 md:w-64 h-1.5 bg-gray-800 border border-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-linear-to-r from-cyan-500 via-purple-500 to-pink-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>
      </div>

      {/* ─────────────────────────────────────
          📱 MOBILE — HUD STYLE (LIKE YOUR IMAGE)
      ───────────────────────────────────── */}
      <div className="mt-3 sm:hidden">
        <div className="bg-black/60 border border-purple-500/20 rounded-2xl px-3 py-2">

          {/* Greeting */}
          <p className="text-[12px] text-gray-300 mb-1">
            “Hey, <span className="text-white font-semibold">{userName}</span>”
          </p>

          <div className="flex items-center justify-between">

            {/* XP BAR */}
            <div className="flex flex-col">

              <div className="relative w-40 h-2 bg-gray-800 rounded-full overflow-hidden border border-gray-700">
                <div
                  className="h-full bg-linear-to-r from-cyan-400 via-purple-500 to-pink-500"
                  style={{ width: `${progressPercent}%` }}
                />

                {/* XP GEM ICON (optional image placeholder) */}
                <div className="absolute -top-[6px] left-1/2 -translate-x-1/2">
                  <div className="h-4 w-4 rounded-full bg-cyan-200 border border-white shadow" />
                </div>
              </div>

              <span className="text-[10px] text-gray-400 mt-1">
                XP {xpValue}/{xpMaxValue}
              </span>
            </div>

            {/* LEVEL BADGE */}
            <div className="px-3 py-1 rounded-full bg-linear-to-r from-pink-500 to-purple-600
            text-white text-[10px] font-bold">
              LV {levelValue}
            </div>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────
          🖥 DESKTOP — NORMAL WIDE XP CARD
      ───────────────────────────────────── */}
      
    </header>
  );
};

export default Header;
