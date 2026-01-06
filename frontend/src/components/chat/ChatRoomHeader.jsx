import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ChatRoomHeader = ({ roomId }) => {
  const navigate = useNavigate();

  return (
    <header className="px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex items-center gap-3 border-b border-white/10">
      <button
        onClick={() => navigate(-1)}
        className="h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition"
      >
        <ChevronLeft size={18} className="sm:w-5 sm:h-5" />
      </button>

      <div>
        <p className="font-semibold text-sm sm:text-base md:text-lg">Community Chat</p>
        <p className="text-[10px] sm:text-xs text-gray-400">Room #{roomId}</p>
      </div>
    </header>
  );
};

export default ChatRoomHeader;
