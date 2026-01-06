import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ConnectHeader = () => {
  const navigate = useNavigate();

  return (
    <header className="flex items-center gap-3 px-3 pt-4 pb-2">
      <button
        onClick={() => navigate(-1)}
        className="h-8 w-8 rounded-full bg-white/10 
                   flex items-center justify-center"
      >
        <ChevronLeft className="text-white" />
      </button>

      <h1 className="text-lg font-semibold">
        Connect with gamers
      </h1>
    </header>
  );
};

export default ConnectHeader;
