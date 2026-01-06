const ChatMessageList = ({ messages }) => {
  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 space-y-2 sm:space-y-3">
      {messages.map(msg => (
        <div
          key={msg.id}
          className={`flex gap-2 sm:gap-3 ${
            msg.self ? "justify-end" : "justify-start"
          }`}
        >
          {!msg.self && (
            <img
              src={msg.avatar}
              className="h-7 w-7 sm:h-8 sm:w-8 md:h-9 md:w-9 rounded-full flex-shrink-0"
            />
          )}

          <div
            className={`
              max-w-[70%] sm:max-w-[60%] md:max-w-[50%] rounded-2xl px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm
              ${msg.self
                ? "bg-purple-600/60 border border-purple-400/40"
                : "bg-white/10 border border-white/20"}
            `}
          >
            {!msg.self && (
              <p className="text-[10px] sm:text-xs text-gray-400 mb-1">
                {msg.user}
              </p>
            )}

            <p className="break-words">{msg.text}</p>

            <span className="text-[9px] sm:text-[10px] text-gray-400 mt-1 block">
              {msg.time}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ChatMessageList;
