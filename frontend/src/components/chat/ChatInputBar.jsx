import { useState } from "react";
import { Paperclip, Send } from "lucide-react";

const ChatInputBar = ({ onSend }) => {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (!message.trim()) return;
    onSend(message);
    setMessage("");
  };

  return (
    <div className="px-3 sm:px-4 md:px-6 py-2 sm:py-3 border-t border-white/10 bg-[#080612]">
      <div className="flex items-center gap-2 sm:gap-3">
        
        <button className="h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition">
          <Paperclip size={18} className="sm:w-5 sm:h-5" />
        </button>

        <input
          value={message}
          onChange={e => setMessage(e.target.value)}
          placeholder="Send a message..."
          className="flex-1 bg-white/10 rounded-full px-3 sm:px-4 py-2 text-xs sm:text-sm outline-none hover:bg-white/20 transition"
        />

        <button
          onClick={handleSend}
          className="h-9 sm:h-10 px-3 sm:px-4 rounded-full bg-purple-600 text-xs sm:text-sm font-medium hover:bg-purple-700 transition"
        >
          <Send size={16} className="sm:w-4 sm:h-4" />
        </button>
      </div>
    </div>
  );
};

export default ChatInputBar;
