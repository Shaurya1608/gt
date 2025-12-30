const MissionCard = ({
  image,
  title,
  reward = "Claim Reward",
  xp = "40XP",
  status = "Starts in 12.25",
}) => {
  return (
    <div className="bg-[#0b0b0b] border border-white/10 rounded-2xl p-3">
      
      {/* Mission Image */}
      <div className="w-full h-28 rounded-xl overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Title */}
      <p className="mt-3 text-white font-semibold text-sm leading-tight">
        {title}
      </p>

      {/* Reward Row */}
      <div className="mt-2 flex items-center justify-between">
        
        {/* Reward Badge */}
        <span className="px-3 py-1 rounded-full text-[12px]
                         bg-purple-600/20 text-purple-300 border border-purple-500/30">
          {reward}
        </span>

        {/* XP */}
        <span className="text-yellow-300 text-[12px] font-semibold">
          {xp}
        </span>
      </div>

      {/* Status Chip */}
      <div className="mt-2">
        <span className="px-3 py-1 rounded-full text-[11px]
                         bg-white/10 text-white/70 border border-white/20">
          {status}
        </span>
      </div>
    </div>
  );
};

export default MissionCard;
