const MissionCard = ({
  image,
  title,
  reward = "Claim Reward",
  xp = "40XP",
  status = "Starts in 12.25",
}) => {
  return (
    <div className="bg-[#0b0b0b] border border-white/10 rounded-2xl p-2 sm:p-3 md:p-4 hover:border-white/20 transition">
      
      {/* Mission Image */}
      <div className="w-full h-20 sm:h-24 md:h-28 rounded-xl overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Title */}
      <p className="mt-2 sm:mt-3 text-white font-semibold text-xs sm:text-sm leading-tight line-clamp-2">
        {title}
      </p>

      {/* Reward Row */}
      <div className="mt-2 flex items-center justify-between gap-2">
        
        {/* Reward Badge */}
        <span className="px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-[11px]
                         bg-purple-600/20 text-purple-300 border border-purple-500/30 flex-shrink-0">
          {reward}
        </span>

        {/* XP */}
        <span className="text-yellow-300 text-[10px] sm:text-xs md:text-sm font-semibold flex-shrink-0">
          {xp}
        </span>
      </div>

      {/* Status Chip */}
      <div className="mt-2">
        <span className="px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-[11px]
                         bg-white/10 text-white/70 border border-white/20 line-clamp-1">
          {status}
        </span>
      </div>
    </div>
  );
};

export default MissionCard;
