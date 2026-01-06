const LeaderboardList = ({ players }) => {
  return (
    <div className="px-4 sm:px-6 lg:px-8 space-y-2 sm:space-y-2.5">
      {players.map((p, index) => (
        <LeaderboardRow
          key={p.id}
          player={p}
          rank={index + 1}
          isYou={p.name === "You"}
        />
      ))}
    </div>
  );
};

const LeaderboardRow = ({ player, rank, isYou }) => {
  const bgByRank = {
    1: "from-[#FFF7B2] to-[#FFEC80]",
    2: "from-[#FFE8EC] to-[#FFD4DC]",
    3: "from-[#E8F0FF] to-[#D0E4FF]",
    4: "from-[#FFF9E6] to-[#FFF2CC]",
    5: "from-[#FFF7B2] to-[#FFEC80]",
  };

  const rankBadgeColors = {
    1: "from-yellow-400 to-orange-500",
    2: "from-pink-400 to-rose-500",
    3: "from-blue-400 to-indigo-500",
    4: "from-amber-300 to-yellow-500",
    5: "from-yellow-400 to-amber-500",
  };

  const bg = bgByRank[rank] || "from-[#FFF9E6] to-[#FFF2CC]";
  const rankBg = rankBadgeColors[rank] || "from-gray-400 to-gray-500";

  return (
    <div className={`
      flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3 rounded-2xl bg-linear-to-r ${bg} px-3 sm:px-4 py-2 sm:py-2.5 text-sm
      ${isYou ? "ring-2 ring-purple-400/50" : ""}
    `}>
      {/* Rank badge + avatar */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <div className={`
          w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-Linear-to-br ${rankBg}
          flex items-center justify-center
          text-[9px] sm:text-[10px] font-bold text-white shadow-sm
        `}>
          {rank}
        </div>
        <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-full overflow-hidden border-2 border-purple-300 shadow-sm flex-shrink-0">
          <img
            src={player.avatar || "https://i.pravatar.cc/150"}
            alt={player.name}
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* Name */}
      <div className="flex-1 min-w-0">
        <p className="text-xs sm:text-sm font-semibold text-gray-800 truncate">
          {player.name}
          {isYou && <span className="text-purple-600"> (You)</span>}
        </p>
      </div>

      {/* Missions pill */}
      <div className="flex items-center gap-1 sm:gap-1.5 flex-shrink-0">
        <div className={`
          inline-flex items-center gap-1 rounded-full px-2 sm:px-2.5 py-0.5 sm:py-1 text-[9px] sm:text-[10px] shadow-sm whitespace-nowrap
          ${isYou 
            ? "bg-linear-to-r from-purple-100 to-pink-100 border border-purple-200" 
            : "bg-white/90"
          }
        `}>
          <span className="font-semibold text-gray-700">Lv.{player.level}</span>
          <span className="text-gray-500 hidden sm:inline">{player.missions} Missions</span>
        </div>
        {/* Decorative badge based on rank */}
        <span className="text-base sm:text-lg flex-shrink-0">
          {rank === 1 && "🏅"}
          {rank === 2 && "🎀"}
          {rank === 3 && "💎"}
          {rank === 4 && "⭐"}
          {rank === 5 && "🔥"}
        </span>
      </div>
    </div>
  );
};

export default LeaderboardList;
