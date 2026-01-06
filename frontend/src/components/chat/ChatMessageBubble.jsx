const ChatMessageList = ({ messages }) => {
  return (
    <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
      {messages.map(msg => (
        <div
          key={msg.id}
          className={`flex gap-2 ${
            msg.self ? "justify-end" : "justify-start"
          }`}
        >
          {!msg.self && (
            <img
              src={msg.avatar}
              className="h-8 w-8 rounded-full"
            />
          )}

          <div
            className={`
              max-w-[75%] rounded-2xl px-3 py-2 text-sm
              ${msg.self
                ? "bg-purple-600/60 border border-purple-400/40"
                : "bg-white/10 border border-white/20"}
            `}
          >
            {!msg.self && (
              <p className="text-[11px] text-gray-400 mb-1">
                {msg.user}
              </p>
            )}

            <p>{msg.text}</p>

            <span className="text-[10px] text-gray-400 mt-1 block">
              {msg.time}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ChatMessageList;
