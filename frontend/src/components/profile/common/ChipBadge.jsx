const ChipBadge = ({
  label,
  active = false,
  onClick,
}) => {
  return (
    <button
      onClick={onClick}
      className={`px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm md:text-base font-medium transition hover:shadow-md
        ${active
          ? "bg-purple-600 text-white shadow-lg"
          : "bg-[#1a1a1a] text-white/70 border border-white/10 hover:border-white/20"
        }`}
    >
      {label}
    </button>
  );
};

export default ChipBadge;
