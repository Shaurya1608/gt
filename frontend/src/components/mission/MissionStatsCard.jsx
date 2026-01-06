const MissionStatsCard = ({ stats = {} }) => {
  const items = [
    { label: "Price pot", value: `GTC ${stats.pot ?? 100}` },
    { label: "Time left", value: stats.timeLeft ?? "11H 36M" },
    { label: "Earn points", value: `GTC ${stats.earn ?? 0}` },
  ];

  return (
    <div
      className="
        bg-[#0d0a24]
        border border-purple-400/40
        rounded-2xl
        p-4
        sm:p-5
        md:p-6
        lg:p-7
      "
    >
      <div className="grid gap-3 grid-cols-1 sm:grid-cols-3">
        {items.map((item, i) => (
          <div
            key={i}
            className="
              flex items-center justify-between
              bg-[#120f3a]
              border border-purple-300/30
              rounded-full
              px-4 py-2
              text-xs
              sm:text-sm
              md:text-base
              lg:text-lg
            "
          >
            <span>{item.label}</span>
            <span className="text-purple-300 font-semibold text-xs md:text-sm">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MissionStatsCard;
