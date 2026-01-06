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
    <div className="px-3 py-2 border-t border-white/10 bg-[#080612]">
      <div className="flex items-center gap-2">
        
        <button className="h-9 w-9 rounded-full bg-white/10 flex items-center justify-center">
          <Paperclip size={18} />
        </button>

        <input
          value={message}
          onChange={e => setMessage(e.target.value)}
          placeholder="Send a message..."
          className="flex-1 bg-white/10 rounded-full px-3 py-2 text-sm outline-none"
        />

        <button
          onClick={handleSend}
          className="h-9 px-4 rounded-full bg-purple-600 text-sm font-medium"
        >
          <Send size={16} />
        </button>
      </div>
    </div>
  );
};

export default ChatInputBar;
