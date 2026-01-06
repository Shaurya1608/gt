import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Users, Wifi } from "lucide-react";

import ConnectHeader from "../components/connect/ConnectHeader";
import ConnectTabs from "../components/connect/ConnectTabs";
import CommunityCard from "../components/connect/CommunityCard";

// 📋 API-Ready dummy data structure
const mockCommunities = [
  {
    id: 1,
    name: "Maxing Out",
    members: 13,
    icon: "https://i.pinimg.com/1200x/db/40/02/db40028b2be3ebecec7e5ad723c0bb5a.jpg",
    badge: "VERIFIED",
    description: "Elite gamers pushing max ranks",
    online: 8,
    joined: false,
  },
  {
    id: 2,
    name: "The Radiants",
    members: 15,
    icon: "https://i.pinimg.com/736x/68/22/84/682284454dad9d6b81367ff159f1b76f.jpg",
    badge: "HOT",
    description: "Competitive gameplay & tournaments",
    online: 12,
    joined: true,
  },
  {
    id: 3,
    name: "BGMI Warriors",
    members: 18,
    icon: "https://i.pinimg.com/1200x/e9/2b/6e/e92b6e07ccd713ab9e4df880dbf260b8.jpg",
    badge: "POPULAR",
    description: "Battle Royale champions",
    online: 15,
    joined: false,
  },
  {
    id: 4,
    name: "Skill Warriors",
    members: 9,
    icon: "https://i.pinimg.com/1200x/d8/e6/2b/d8e62bb2e102253419f6c79e354db42b.jpg",
    badge: "VERIFIED",
    description: "Building stronger teamwork",
    online: 6,
    joined: false,
  },
  {
    id: 5,
    name: "Last Men Standing",
    members: 15,
    icon: "https://i.pinimg.com/736x/24/75/93/247593454f25aea68e5d4157016d1f4c.jpg",
    badge: "",
    description: "Survival & strategy focused",
    online: 9,
    joined: true,
  },
  {
    id: 6,
    name: "Midnight Legends",
    members: 22,
    icon: "https://i.pinimg.com/1200x/48/d2/f1/48d2f1c5e8b1f4d5e9c1b2a3e4f5g6h7.jpg",
    badge: "HOT",
    description: "Nocturnal gaming squad",
    online: 11,
    joined: false,
  },
];

const mockVoiceRooms = [
  {
    id: 101,
    name: "Tournament Lobby",
    members: 8,
    capacity: 12,
    host: "ProGamer_X",
    active: true,
  },
  {
    id: 102,
    name: "Casual Gaming",
    members: 5,
    capacity: 20,
    host: "SkyWalker",
    active: true,
  },
  {
    id: 103,
    name: "Team Strategy",
    members: 4,
    capacity: 10,
    host: "StratMaster",
    active: false,
  },
];

const slugify = (text) =>
  text.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");

const ConnectPage = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState("community");
  const [searchQuery, setSearchQuery] = useState("");

  // Filter communities based on search
  const filteredCommunities = useMemo(() => {
    return mockCommunities.filter((community) =>
      community.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      community.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const handleJoinCommunity = (community) => {
    navigate(`/chat/${slugify(community.name)}`, {
      state: community,
    });
  };

  const handleJoinVoiceRoom = (room) => {
    navigate(`/voice/${slugify(room.name)}`, {
      state: room,
    });
  };

  return (
    <div className="min-h-screen bg-black text-white flex justify-center">
      <div className="w-full max-w-sm sm:max-w-md md:max-w-2xl lg:max-w-4xl xl:max-w-6xl 2xl:max-w-7xl mx-auto pb-20">
        <ConnectHeader />
        <ConnectTabs active={tab} onChange={setTab} />

        <div className="px-4 sm:px-6 lg:px-8 mt-6">
          {/* SEARCH BAR */}
          {tab === "community" && (
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 h-4 w-4 sm:h-5 sm:w-5" />
                <input
                  type="text"
                  placeholder="Search communities..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-2 sm:py-2.5 text-xs sm:text-sm
                           placeholder-gray-500 text-white focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/30 transition"
                />
              </div>
            </div>
          )}

          {/* COMMUNITY TAB */}
          {tab === "community" && (
            <div className="space-y-4">
              {/* Section Header */}
              <div className="flex items-center justify-between">
                <h2 className="text-sm sm:text-base font-semibold text-gray-300 flex items-center gap-2">
                  <Users className="h-4 w-4 sm:h-5 sm:w-5" />
                  Popular Communities
                </h2>
                <span className="text-xs sm:text-sm text-gray-500">{filteredCommunities.length} found</span>
              </div>

              {/* Communities List */}
              {filteredCommunities.length > 0 ? (
                <div className="space-y-3">
                  {filteredCommunities.map((community) => (
                    <CommunityCard
                      key={community.id}
                      community={community}
                      onJoin={handleJoinCommunity}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Users className="h-12 w-12 sm:h-14 sm:w-14 mx-auto text-gray-600 mb-3" />
                  <p className="text-sm sm:text-base text-gray-400">No communities found</p>
                  <p className="text-xs sm:text-sm text-gray-500 mt-1">Try a different search term</p>
                </div>
              )}
            </div>
          )}

          {/* VOICE ROOMS TAB */}
          {tab === "voice" && (
            <div className="space-y-4">
              {/* Section Header */}
              <div className="flex items-center justify-between">
                <h2 className="text-sm sm:text-base font-semibold text-gray-300 flex items-center gap-2">
                  <Wifi className="h-4 w-4 sm:h-5 sm:w-5" />
                  Active Voice Rooms
                </h2>
                <span className="text-xs sm:text-sm text-gray-500">{mockVoiceRooms.length} active</span>
              </div>

              {/* Voice Rooms List */}
              <div className="space-y-3">
                {mockVoiceRooms.map((room) => (
                  <div
                    key={room.id}
                    className="flex items-center justify-between p-3 sm:p-4 rounded-2xl bg-linear-to-r from-blue-500/20 to-cyan-500/20
                             border border-blue-500/30 hover:border-blue-500/60 transition cursor-pointer group"
                    onClick={() => handleJoinVoiceRoom(room)}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 sm:gap-3 mb-1">
                        <h3 className="text-sm sm:text-base font-semibold text-white truncate">{room.name}</h3>
                        {room.active && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-500/20 text-green-400 text-[10px] sm:text-xs whitespace-nowrap shrink-0">
                            <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
                            Live
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-gray-400">
                        Hosted by <span className="text-cyan-400 font-medium">{room.host}</span>
                      </p>
                    </div>

                    <div className="text-right shrink-0 ml-4">
                      <p className="text-sm sm:text-base font-semibold text-white">{room.members}/{room.capacity}</p>
                      <p className="text-[10px] sm:text-xs text-gray-400">members</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ConnectPage;
