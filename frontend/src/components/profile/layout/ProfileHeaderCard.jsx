import StatBadge from "../stats/StatBadge";

const ProfileHeaderCard = ({
  avatar,
  stats,
  onAvatarChange
}) => {
  return (
    <div className="relative w-full flex flex-col items-center mt-2">

      <div className="w-[92%] bg-amber-50 rounded-3xl shadow-xl px-4 pt-16 pb-5 relative">

        {/* Avatar */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2">
          <div className="relative">

            <div className="w-28 h-28 rounded-full bg-linear-to-br
              from-purple-700 to-purple-400
              flex items-center justify-center
              shadow-[0_0_45px_rgba(168,85,247,0.65)]">

              <img
                src={avatar}
                className="w-24 h-24 rounded-full object-cover border-4 border-black"
              />
            </div>

            {/* ⭐ change avatar button */}
            <label className="
              absolute bottom-1 right-1
              w-8 h-8 rounded-full bg-purple-600
              border-2 border-black flex items-center justify-center
              cursor-pointer shadow-lg">
              <span className="text-white text-sm">+</span>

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
        <div className="flex items-center justify-between gap-3 mt-4">

          <StatBadge label="GTC" value={stats.coins} big color="yellow" />
          <StatBadge label="Crowns" value={stats.crowns} big color="pink" />
          <StatBadge label="XP" value={stats.gems} big color="purple" />

        </div>

      </div>
    </div>
  );
};

export default ProfileHeaderCard;
