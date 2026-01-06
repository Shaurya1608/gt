import { useParams } from "react-router-dom";
import { useState } from "react";
import ChatRoomHeader from "../components/chat/ChatRoomHeader";
import ChatMessageList from "../components/chat/ChatMessageBubble";
import ChatInputBar from "../components/chat/ChatInputBar";
import AnnouncementBanner from "../components/chat/AnnouncementBanner";



const ChatRoom = () => {
  const { roomId } = useParams();

  const [messages, setMessages] = useState([
    {
      id: 1,
      user: "John",
      avatar: "https://i.pravatar.cc/150?img=11",
      text: "Yo team! New mission is crazy 🔥",
      time: "10:22 AM",
      self: false,
    },
    {
      id: 2,
      user: "You",
      avatar: "https://i.pravatar.cc/150?img=9",
      text: "Fr 😈 grinding tonight?",
      time: "10:23 AM",
      self: true,
    },
  ]);

  const sendMessage = (msg) => {
    setMessages(prev => [
      ...prev,
      {
        id: Date.now(),
        user: "You",
        text: msg,
        avatar: "https://i.pravatar.cc/150?img=9",
        time: "Now",
        self: true,
      }
    ]);
  };

  return (
    <div className="min-h-screen bg-[#050409] text-white flex flex-col">
      <div className="flex flex-col h-full max-w-sm sm:max-w-md md:max-w-2xl lg:max-w-4xl xl:max-w-6xl 2xl:max-w-7xl mx-auto w-full">
        <ChatRoomHeader roomId={roomId} />
        
        <AnnouncementBanner
          title="Announcement"
          message="Maximum headshots = Wireless mouse"
          createdBy="John (Clan Leader)"
          />

        <ChatMessageList messages={messages} />

        <ChatInputBar onSend={sendMessage} />
      </div>
    </div>
  );
};

export default ChatRoom;
