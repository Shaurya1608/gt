import StatBadge from "../stats/StatBadge";

const ProfileHeaderCard = ({
  avatar,
  stats,
  onAvatarChange
}) => {
  return (
    <div className="relative w-full flex flex-col items-center mt-2">

      <div className="w-[92%] sm:w-[95%] md:w-full lg:w-[90%] bg-amber-50 rounded-3xl shadow-xl px-4 sm:px-6 md:px-8 pt-16 sm:pt-20 md:pt-24 pb-6 sm:pb-7 md:pb-8 relative">

        {/* Avatar */}
        <div className="absolute -top-12 sm:-top-16 left-1/2 -translate-x-1/2">
          <div className="relative">

            <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-full bg-linear-to-br
              from-purple-700 to-purple-400
              flex items-center justify-center
              shadow-[0_0_45px_rgba(168,85,247,0.65)]">

              <img
                src={avatar}
                className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 rounded-full object-cover border-4 border-black"
              />
            </div>

            {/* ⭐ change avatar button */}
            <label className="
              absolute bottom-0 right-0
              w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full bg-purple-600
              border-2 border-black flex items-center justify-center
              cursor-pointer shadow-lg hover:bg-purple-700 transition">
              <span className="text-white text-xs sm:text-sm">+</span>

              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={e => onAvatarChange(e.target.files[0])}
              />
            </label>

          </div>
        </div>

        {/* Stat Badges */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3 md:gap-4 mt-4">

          <StatBadge label="GTC" value={stats.coins} big color="yellow" />
          <StatBadge label="Crowns" value={stats.crowns} big color="pink" />
          <StatBadge label="XP" value={stats.gems} big color="purple" />

        </div>

      </div>
    </div>
  );
};

export default ProfileHeaderCard;
