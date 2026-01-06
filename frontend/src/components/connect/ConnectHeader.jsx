import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ConnectHeader = () => {
  const navigate = useNavigate();

  return (
    <header className="flex items-center gap-3 px-4 sm:px-6 lg:px-8 pt-4 pb-2">
      <button
        onClick={() => navigate(-1)}
        className="h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-white/10 
                   flex items-center justify-center hover:bg-white/20 transition"
      >
        <ChevronLeft className="text-white h-4 w-4 sm:h-5 sm:w-5" />
      </button>

      <h1 className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold">
        Connect with gamers
      </h1>
    </header>
  );
};

export default ConnectHeader;
