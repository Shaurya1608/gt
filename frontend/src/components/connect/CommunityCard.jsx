import { motion } from "framer-motion";

const CommunityCard = ({ group, onJoin }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileTap={{ scale: 0.98 }}
      className="
        flex items-center gap-3 sm:gap-4 
        rounded-3xl px-3 sm:px-4 md:px-5 py-3 md:py-4
        bg-linear-to-r from-[#a335ff] via-[#d43bff] to-[#ff2fb2]
        shadow-[0_0_20px_rgba(212,59,255,.35)]
        cursor-pointer
      "
      onClick={() => onJoin?.(group)}   // 👉 whole card opens chat
    >

      {/* COMMUNITY ICON */}
      <div className="flex flex-col items-center flex-shrink-0">
        <div className="
          h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16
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
          <p className="text-[9px] sm:text-[10px] mt-1 font-bold opacity-80">
            {group.iconLabel}
          </p>
        )}
      </div>

      {/* TEXT */}
      <div className="flex-1 min-w-0">
        <p className="text-sm sm:text-base md:text-lg font-semibold line-clamp-1">
          {group.name}
        </p>

        <p className="text-[10px] sm:text-xs opacity-80">
          Members : {group.members}
        </p>

        <p className="text-[10px] sm:text-xs md:text-sm font-semibold mt-1 tracking-wide">
          NEW MISSION UP !!!!
        </p>
      </div>

      {/* JOIN BUTTON */}
      <button
        onClick={(e) => {
          e.stopPropagation();        // 👉 prevents double trigger
          onJoin?.(group);           // 👉 also opens chat
        }}
        className="
          px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 
          text-[10px] sm:text-xs md:text-sm
          rounded-full bg-white text-gray-800 font-semibold 
          shadow-sm hover:bg-purple-100 transition
          flex-shrink-0 whitespace-nowrap
        "
      >
        Join
      </button>
    </motion.div>
  );
};

export default CommunityCard;
