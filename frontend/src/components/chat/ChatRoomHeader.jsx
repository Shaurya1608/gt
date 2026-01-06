import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ChatRoomHeader = ({ roomId }) => {
  const navigate = useNavigate();

  return (
    <header className="px-4 py-3  flex items-center gap-3 border-b border-white/10">
      <button
        onClick={() => navigate(-1)}
        className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center"
      >
        <ChevronLeft size={18} />
      </button>

      <div>
        <p className="font-semibold text-[15px]">Community Chat</p>
        <p className="text-[11px] text-gray-400">Room #{roomId}</p>
      </div>
    </header>
  );
};

export default ChatRoomHeader;
