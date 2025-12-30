import ChipBadge from "../common/ChipBadge";

const MissionTabs = ({
  activeTab = "missions",
  counts = {
    tournaments: 2,
    missions: 7,
    ongoing: 4
  },
  onChange
}) => {
  const tabs = [
    { key: "tournaments", label: "Tournaments", count: counts.tournaments },
    { key: "missions", label: "Missions", count: counts.missions },
    { key: "ongoing", label: "On going", count: counts.ongoing },
  ];

  return (
    <div className="flex items-center justify-center gap-4 mt-5">
      {tabs.map(tab => (
        <div key={tab.key} className="relative">

          {/* Count Bubble */}
          <span className={`
            absolute -top-2 -right-2 text-[10px]
            px-2 py-0.5 rounded-full
            ${activeTab === tab.key
              ? "bg-purple-500 text-white"
              : "bg-white/10 text-white/70"
            }
          `}>
            {tab.count}
          </span>

          {/* Tab Button */}
          <ChipBadge
            label={tab.label}
            active={activeTab === tab.key}
            onClick={() => onChange?.(tab.key)}
          />
        </div>
      ))}
    </div>
  );
};

export default MissionTabs;
