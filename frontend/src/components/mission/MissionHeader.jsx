import { useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";

const MissionHeader = () => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center gap-3 px-1">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="
          h-9 w-9 rounded-full
          flex items-center justify-center
          bg-white/10 hover:bg-white/20
          border border-white/20
          transition
        "
      >
        <ChevronLeft className="h-5 w-5 text-white" />
      </button>

      {/* Page Title */}
      <h1 className="text-2xl font-semibold sm:text-3xl">
        BGMI Missions
      </h1>
    </div>
  );
};

export default MissionHeader;
