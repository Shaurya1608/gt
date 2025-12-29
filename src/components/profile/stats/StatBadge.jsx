const StatBadge = ({ label, value, color = "purple", big = false }) => {
  const colors = {
    yellow: "from-yellow-400 to-orange-400",
    pink: "from-pink-500 to-purple-500",
    purple: "from-purple-500 to-indigo-500",
  };

  return (
    <div className={`flex-1 ${big ? "py-1" : "py-2"}`}>
      <div className="w-full flex items-center gap-2
                    bg-black rounded-2xl border border-black/10
                      px-3 py-1 shadow-md">

        <div className={`w-2 h-2  rounded-full bg-linear-to-br ${colors[color]}
                        flex items-center justify-center`} />

        <div>
          {/* <p className="text-[10px] text-white/50">{label}</p> */}

          <p className={`font-semibold text-white
                         ${big ? "text-xs" : "text-sm"}`}>
            {value?.toLocaleString()}
          </p>
        </div>

      </div>
    </div>
  );
};

export default StatBadge;
