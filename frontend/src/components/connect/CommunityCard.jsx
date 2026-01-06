import { motion } from "framer-motion";
import { MessageSquare, Users } from "lucide-react";

const CommunityCard = ({ community, onJoin }) => {
  const getBadgeColor = (badge) => {
    switch (badge) {
      case "VERIFIED":
        return "bg-green-500/20 text-green-400 border border-green-500/30";
      case "HOT":
        return "bg-red-500/20 text-red-400 border border-red-500/30";
      case "POPULAR":
        return "bg-purple-500/20 text-purple-400 border border-purple-500/30";
      default:
        return "";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileTap={{ scale: 0.98 }}
      className="group relative flex flex-col p-3 sm:p-4 md:p-5 rounded-2xl 
                 bg-linear-to-r from-purple-500/10 to-pink-500/10
                 border border-purple-500/30 hover:border-purple-500/60
                 shadow-lg hover:shadow-purple-500/20 transition-all duration-300 cursor-pointer
                 hover:bg-linear-to-r hover:from-purple-500/15 hover:to-pink-500/15"
      onClick={() => onJoin?.(community)}
    >
      {/* Top Section - Icon & Main Info */}
      <div className="flex items-start gap-3 sm:gap-4">
        {/* COMMUNITY ICON */}
        <div className="shrink-0 relative">
          <div className="h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 rounded-2xl overflow-hidden border-2 border-white/50 group-hover:border-purple-400/70 transition">
            <img
              src={community.icon}
              alt={community.name}
              className="h-full w-full object-cover"
            />
          </div>
          {/* Online Status Indicator */}
          <span className="absolute bottom-0 right-0 h-3 w-3 sm:h-3.5 sm:w-3.5 rounded-full bg-green-500 border-2 border-black animate-pulse" />
        </div>

        {/* TEXT SECTION */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <div className="flex-1 min-w-0">
              <h3 className="text-sm sm:text-base md:text-lg font-bold text-white truncate group-hover:text-purple-200 transition">
                {community.name}
              </h3>
            </div>
            {community.badge && (
              <span className={`px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold whitespace-nowrap shrink-0 ${getBadgeColor(community.badge)}`}>
                {community.badge}
              </span>
            )}
          </div>

          {/* Description */}
          <p className="text-[10px] sm:text-xs text-gray-300 line-clamp-1 mb-2">
            {community.description}
          </p>

          {/* Stats */}
          <div className="flex items-center gap-4 text-[10px] sm:text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <Users className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              {community.members} members
            </span>
            <span className="flex items-center gap-1 text-green-400">
              <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
              {community.online} online
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Section - Action Button */}
      <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-1 text-[10px] sm:text-xs text-gray-400">
          <MessageSquare className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
          <span>Chat now</span>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onJoin?.(community);
          }}
          className={`px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 text-[10px] sm:text-xs md:text-sm font-semibold rounded-full 
                     transition-all duration-300 shrink-0 whitespace-nowrap
                     ${
                       community.joined
                         ? "bg-gray-500/30 text-gray-300 border border-gray-500/50 hover:bg-gray-500/40"
                         : "bg-linear-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/50 hover:shadow-lg hover:shadow-purple-500/70 hover:from-purple-600 hover:to-pink-600"
                     }`}
          disabled={community.joined}
        >
          {community.joined ? "✓ Joined" : "Join Now"}
        </button>
      </div>
    </motion.div>
  );
};

export default CommunityCard;
