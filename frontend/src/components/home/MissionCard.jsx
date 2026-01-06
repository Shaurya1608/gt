
const MissionCard = ({
  mission,
  onStart,              // later: callback to trigger backend action
}) => {
  if (!mission) return null;

  return (
    <article className="relative flex flex-col overflow-hidden rounded-3xl bg-linear-to-b from-purple-900/70 to-purple-900/40 border border-purple-500/70 shadow-[0_0_25px_rgba(168,85,247,0.75)] hover:shadow-[0_0_35px_rgba(168,85,247,0.95)] transition-shadow h-full">
      {/* image */}
      {mission.image && (
        <div className="h-24 sm:h-28 md:h-32 w-full overflow-hidden">
          <img
            src={mission.image}
            alt={mission.title}
            className="h-full w-full object-cover"
          />
        </div>
      )}

      {/* content */}
      <div className="p-2 sm:p-3 md:p-4 flex flex-col gap-1 flex-1">
        <h4 className="text-xs sm:text-sm md:text-base font-semibold text-white line-clamp-2">
          {mission.title}
        </h4>
        <p className="text-[9px] sm:text-[10px] md:text-xs leading-tight text-gray-200 line-clamp-2">
          {mission.description}
        </p>

        <div className="mt-auto pt-2 flex items-center justify-between gap-2">
          <span className="text-[9px] sm:text-[10px] md:text-xs text-purple-200">
            GTC:{" "}
            <span className="font-semibold">
              {mission.reward}
            </span>
          </span>

          <button
            type="button"
            onClick={() => onStart?.(mission)} // later: call API / navigate
            className="rounded-full bg-blue-500 px-2 sm:px-3 md:px-4 py-1 text-[9px] sm:text-[10px] md:text-xs font-semibold text-white hover:bg-blue-400 active:scale-95 transition cursor-pointer whitespace-nowrap"
          >
            Start Game
          </button>
        </div>
      </div>
    </article>
  );
};

export default MissionCard;
