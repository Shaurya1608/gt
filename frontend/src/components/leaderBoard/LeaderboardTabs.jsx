const LeaderboardTabs = ({ mode, onChange }) => {
  return (
    <div className="flex justify-center px-4">
      <div className="inline-flex bg-gray-800/80 rounded-full p-1">
        <button
          onClick={() => onChange("monthly")}
          className={`
            px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm md:text-base font-semibold flex items-center gap-1.5
            transition-all duration-300
            ${mode === "monthly" 
              ? "bg-linear-to-r from-purple-500 to-pink-500 text-white shadow-lg" 
              : "text-gray-400 hover:text-gray-300"
            }
          `}
        >
          Monthly
          <span className="text-sm sm:text-base">🏆</span>
        </button>

        <button
          onClick={() => onChange("weekly")}
          className={`
            px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm md:text-base font-semibold flex items-center gap-1.5
            transition-all duration-300
            ${mode === "weekly" 
              ? "bg-linear-to-r from-purple-500 to-pink-500 text-white shadow-lg" 
              : "text-gray-400 hover:text-gray-300"
            }
          `}
        >
          Weekly
          <span className="text-sm sm:text-base">🎖️</span>
        </button>
      </div>
    </div>
  );
};

export default LeaderboardTabs;
