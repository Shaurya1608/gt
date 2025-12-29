const ChipBadge = ({
  label,
  active = false,
  onClick,
}) => {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-1 rounded-full text-sm font-medium transition
        ${active
          ? "bg-purple-600 text-white shadow-lg"
          : "bg-[#1a1a1a] text-white/70 border border-white/10"
        }`}
    >
      {label}
    </button>
  );
};

export default ChipBadge;
