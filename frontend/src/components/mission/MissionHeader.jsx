import { useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";

const MissionHeader = () => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center gap-3 px-1 sm:px-2 md:px-4">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="
          h-9 w-9 sm:h-10 sm:w-10 rounded-full
          flex items-center justify-center
          bg-white/10 hover:bg-white/20
          border border-white/20
          transition
        "
      >
        <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
      </button>

      {/* Page Title */}
      <h1 className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-semibold">
        BGMI Missions
      </h1>
    </div>
  );
};

export default MissionHeader;
