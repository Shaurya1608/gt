import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const RewardsHeader = () => {
  const navigate = useNavigate();

  return (
    <header className="px-4 pt-3 pb-3">
      <div className="relative flex items-center justify-center">

        {/* Back button (left) */}
        <button
          onClick={() => navigate(-1)}
          className="absolute left-0 h-8 w-8 rounded-full bg-white/10 flex items-center justify-center"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        {/* ⭐ TRUE CENTERED TITLE */}
        <h2 className="text-xl font-semibold">
          Rewards Store
        </h2>

        {/* Spacer (right) to balance layout */}
        <div className="absolute right-0 h-8 w-8" />
      </div>
    </header>
  );
};

export default RewardsHeader;
