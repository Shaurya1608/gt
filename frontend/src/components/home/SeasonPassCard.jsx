const SeasonPassCard = ({
  seasonTitle = "Season 1 : Rise Of Paradise",
  seasonSubtitle = "To End Season",
  freePassPercent = 50,
  premiumPassPercent = 33,
  premiumPrice = "₹49",
}) => {
  return (
    <div className="w-full bg-linear-to-br from-purple-900/40 to-pink-900/40 border border-purple-500/30 rounded-3xl p-3 sm:p-4">
      {/* Season Header */}
      <div className="mb-3">
        <h2 className="text-sm sm:text-base font-bold text-white mb-0">
          {seasonTitle}
        </h2>
        <p className="text-[9px] sm:text-xs text-gray-400">{seasonSubtitle}</p>
      </div>

      <div className="space-y-3">
        {/* FREE PASS */}
        <div>
          <h3 className="text-xs sm:text-sm font-bold text-white mb-2 flex items-center gap-2">
            <span className="text-base">🎁</span> FREE PASS
          </h3>

          <div className="mb-2">
            <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden border border-gray-700 mb-1.5">
              <div
                className="h-full bg-linear-to-r from-yellow-400 to-orange-400 shadow-lg shadow-yellow-500/60 rounded-full"
                style={{ width: `${freePassPercent}%` }}
              />
            </div>
            <p className="text-[10px] text-gray-400">{freePassPercent}% UNLOCKED</p>
          </div>

          <button className="w-full py-1.5 px-3 rounded-lg bg-gray-700/50 border border-gray-600 text-white font-semibold text-[10px] hover:bg-gray-600/50 transition-all duration-300">
            Continue on Free Pass
          </button>
        </div>

        {/* PREMIUM PASS */}
        <div>
          <h3 className="text-xs sm:text-sm font-bold text-white mb-2 flex items-center gap-2">
            <span className="text-base">👑</span> PREMIUM PASS
          </h3>

          <div className="mb-2">
            <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden border border-gray-700 mb-1.5">
              <div
                className="h-full bg-linear-to-r from-cyan-400 to-blue-500 shadow-lg shadow-cyan-500/60 rounded-full"
                style={{ width: `${premiumPassPercent}%` }}
              />
            </div>
            <p className="text-[10px] text-gray-400">{premiumPassPercent}% UNLOCKED</p>
          </div>

          <button className="w-full py-1.5 px-3 rounded-lg bg-linear-to-r from-cyan-600 to-blue-600 text-white font-bold text-[10px] hover:from-cyan-500 hover:to-blue-500 transition-all duration-300 shadow-lg shadow-cyan-500/30">
            UNLOCK PREMIUM PASS FOR {premiumPrice}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SeasonPassCard;
