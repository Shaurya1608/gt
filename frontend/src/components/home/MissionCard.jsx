
const MissionCard = ({
  mission,
  onStart,              // later: callback to trigger backend action
}) => {
  if (!mission) return null;

  return (
    <article className="relative flex flex-col overflow-hidden rounded-3xl bg-linear-to-b from-purple-900/70 to-purple-900/40 border border-purple-500/70 shadow-[0_0_25px_rgba(168,85,247,0.75)]">
      {/* image */}
      {mission.image && (
        <div className="h-32 w-full overflow-hidden">
          <img
            src={mission.image}
            alt={mission.title}
            className="h-full w-full object-cover"
          />
        </div>
      )}

      {/* content */}
      <div className="p-3 flex flex-col gap-1">
        <h4 className="text-xs font-semibold text-white">
          {mission.title}
        </h4>
        <p className="text-[10px] leading-tight text-gray-200">
          {mission.description}
        </p>

        <div className="mt-2 flex items-center justify-between">
          <span className="text-[10px] text-purple-200">
            GTC:{" "}
            <span className="font-semibold">
              {mission.reward}
            </span>
          </span>

          <button
            type="button"
            onClick={() => onStart?.(mission)} // later: call API / navigate
            className="rounded-full bg-blue-500 px-3 py-1 text-[10px] font-semibold text-white hover:bg-blue-400 active:scale-95 transition cursor-pointer"
          >
            Start Game
          </button>
        </div>
      </div>
    </article>
  );
};

export default MissionCard;
