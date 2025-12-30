const LeaderboardTopCards = ({ topThree = [] }) => {
  const Card = ({ player, rank, highlight }) => {
    if (!player) return null;

    return (
      <div
        className={`
          relative
          ${highlight ? "w-35 h-37.5" : "w-25.5 h-30 "}
          rounded-2xl
          ${highlight 
            ? "bg-linear-to-b from-[#FFF9CC] via-[#FFED80] to-[#FFE033]" 
            : "bg-linear-to-b from-[#E8F7FF] via-[#D4EFFF] to-[#C0E7FF]"
          }
          shadow-[0_8px_20px_rgba(0,0,0,0.2)]
          flex flex-col items-center
          transition-all duration-300
          ${highlight ? "z-20" : "z-10"}
          pt-2
          shrink-0
        `}
      >
        {/* Decorative Elements */}
        <div className="absolute -top-2 left-0 right-0 flex justify-center">
          {highlight ? (
            <div className="relative">
              <span className="text-2xl ">👑</span>
              <div className="absolute -left-7 top-0 text-lg">🎉</div>
              <div className="absolute -right-7 top-0 text-lg">🎊</div>
            </div>
          ) : (
            <div className="flex gap-0.5">
              <span className="text-[10px]">✨</span>
              <span className="text-xs">{rank === 2 ? "🦋" : "🌺"}</span>
              <span className="text-[10px]">✨</span>
            </div>
          )}
        </div>

        {/* Small confetti dots */}
        <div className="absolute top-4 left-1.5 w-1 h-1 rounded-full bg-pink-400 opacity-60"></div>
        <div className="absolute top-5 right-2 w-1 h-1 rounded-full bg-blue-400 opacity-60"></div>

        {/* Avatar */}
        <div className="relative mt-2">
          <div
            className={`
              ${highlight ? "h-18 w-18" : "h-11 w-11"} 
              rounded-full p-0.5
              ${highlight
                ? "bg-linear-to-br from-yellow-300 via-yellow-400 to-orange-500"
                : "bg-linear-t-to-br from-purple-400 via-pink-400 to-purple-500"
              }
              shadow-md
            `}
          >
            <div className="h-full w-full rounded-full overflow-hidden bg-gray-200">
              <img
                src={player.avatar || "https://i.pravatar.cc/150"}
                alt={player.name}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          
          {/* Rank badge */}
          <div className={`
            absolute -bottom-1 left-1/2 -translate-x-1/2
            ${highlight ? "w-5 h-5 text-[10px]" : "w-4 h-4 text-[8px]"}
            rounded-full flex items-center justify-center
            font-bold text-white
            ${highlight 
              ? "bg-linear-to-br from-yellow-500 to-orange-600" 
              : "bg-linear-to-br from-purple-500 to-pink-600"
            }
            shadow-sm
          `}>
            {rank}
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 flex flex-col items-center justify-center mt-2 px-1.5">
          <p className={`
            font-bold text-gray-800 truncate max-w-full
            ${highlight ? "text-xs" : "text-[10px]"}
          `}>
            {player.name}
          </p>

          <div className={`
            mt-1 px-1.5 py-0.5 rounded-full
            ${highlight 
              ? "bg-yellow-600/15 text-yellow-800" 
              : "bg-blue-500/15 text-blue-700"
            }
            flex flex-col items-center
            ${highlight ? "text-[9px]" : "text-[7px]"}
            font-medium leading-tight
          `}>
            <span>Lv.{player.level} • {player.missions}</span>
            <span>Missions</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex items-end justify-center gap-2 px-4 overflow-hidden">
      {/* 2nd place - left */}
      <div className="mb-3 shrink-0">
        <Card player={topThree[1]} rank={2} />
      </div>
      
      {/* 1st place - center (elevated) */}
      <div className="shrink-0">
        <Card player={topThree[0]} rank={1} highlight />
      </div>
      
      {/* 3rd place - right */}
      <div className="mb-3 shrink-0">
        <Card player={topThree[2]} rank={3} />
      </div>
    </div>
  );
};

export default LeaderboardTopCards;
