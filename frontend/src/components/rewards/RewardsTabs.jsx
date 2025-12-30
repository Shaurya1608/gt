const RewardsTabs = ({ activeTab, onChange }) => {
  const tabs = ["Daily", "Special", "Weekly"];

  return (
    <div className="px-6 mt-2">
      <div className="bg-[#0b0f25] rounded-full flex justify-between px-1 py-1">

        {tabs.map((tab) => {
          const isActive = activeTab === tab;

          return (
            <button
              key={tab}
              onClick={() => onChange(tab)}
              className={`flex-1 text-sm py-2 rounded-full transition-all
                ${isActive
                  ? "bg-white/20 border border-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.7)]"
                  : "text-gray-300"
                }`}
            >
              {tab}
            </button>
          );
        })}

      </div>
    </div>
  );
};

export default RewardsTabs;
