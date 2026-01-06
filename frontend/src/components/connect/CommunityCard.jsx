import { motion } from "framer-motion";

const CommunityCard = ({ group, onJoin }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileTap={{ scale: 0.98 }}
      className="flex items-center gap-3 rounded-3xl px-3 py-3
                 bg-linear-to-r from-[#a335ff] via-[#d43bff] to-[#ff2fb2]
                 shadow-[0_0_20px_rgba(212,59,255,.35)]"
    >

      {/* BIG ROUND COMMUNITY ICON */}
      <div className="flex flex-col items-center justify-center">
        <div className="
          h-12 w-12 sm:h-14 sm:w-14
          rounded-2xl overflow-hidden
          border-2 border-white/70 shadow-md
        ">
          <img
            src={group.icon}
            alt={group.name}
            className="h-full w-full object-cover"
          />
        </div>

        {group.iconLabel && (
          <p className="text-[9px] mt-1 font-bold opacity-80">
            {group.iconLabel}
          </p>
        )}
      </div>

      {/* TEXT CONTENT */}
      <div className="flex-1">
        <p className="text-[15px] font-semibold">{group.name}</p>

        <p className="text-[10px] opacity-80">
          Members : {group.members}
        </p>

        <p className="text-[11px] font-semibold mt-1 tracking-wide">
          NEW MISSION UP !!!!
        </p>
      </div>

      {/* JOIN BUTTON */}
      <button
        onClick={() => onJoin?.(group)}
        className="px-3 py-1 text-[11px] rounded-full
                   bg-white text-gray-800 font-semibold shadow-sm
                   hover:bg-purple-100 transition"
      >
        Join
      </button>
    </motion.div>
  );
};

export default CommunityCard;
