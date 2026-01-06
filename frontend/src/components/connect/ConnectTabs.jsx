const ConnectTabs = ({ active, onChange }) => {
  return (
    <div className="mt-2 flex gap-6 px-2 text-sm mb-6">
      
      <button
        className={`pb-1 ${
          active === "community"
            ? "font-semibold border-b-2 border-white"
            : "text-gray-400"
        }`}
        onClick={() => onChange("community")}
      >
        Community
      </button>

      <button
        className={`pb-1 ${
          active === "voice"
            ? "font-semibold border-b-2 border-white"
            : "text-gray-400"
        }`}
        onClick={() => onChange("voice")}
      >
        Voice Rooms
      </button>

    </div>
  );
};

export default ConnectTabs;
