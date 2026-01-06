const ConnectTabs = ({ active, onChange }) => {
  return (
    <div className="mt-2 flex gap-4 sm:gap-6 px-4 sm:px-6 lg:px-8 text-xs sm:text-sm mb-6">
      
      <button
        className={`pb-1 transition ${
          active === "community"
            ? "font-semibold border-b-2 border-white text-white"
            : "text-gray-400 hover:text-gray-300"
        }`}
        onClick={() => onChange("community")}
      >
        Community
      </button>

      <button
        className={`pb-1 transition ${
          active === "voice"
            ? "font-semibold border-b-2 border-white text-white"
            : "text-gray-400 hover:text-gray-300"
        }`}
        onClick={() => onChange("voice")}
      >
        Voice Rooms
      </button>

    </div>
  );
};

export default ConnectTabs;
