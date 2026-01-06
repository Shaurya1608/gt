import { useState } from "react";
import { useNavigate } from "react-router-dom";

import ConnectHeader from "../components/connect/ConnectHeader";
import ConnectTabs from "../components/connect/ConnectTabs";
import CommunityCard from "../components/connect/CommunityCard";

const mockGroups = [
  { name: "Maxing Out", members: 13, icon: "https://i.pinimg.com/1200x/db/40/02/db40028b2be3ebecec7e5ad723c0bb5a.jpg", iconLabel: "MAX" },
  { name: "The Radiants", members: 15, icon: "https://i.pinimg.com/736x/68/22/84/682284454dad9d6b81367ff159f1b76f.jpg", iconLabel: "" },
  { name: "BGMI – Warriors", members: 18, icon: "https://i.pinimg.com/1200x/e9/2b/6e/e92b6e07ccd713ab9e4df880dbf260b8.jpg", iconLabel: "" },
  { name: "Skill Warriors", members: 9, icon: "https://i.pinimg.com/1200x/d8/e6/2b/d8e62bb2e102253419f6c79e354db42b.jpg", iconLabel: "MAX" },
  { name: "Last men standing", members: 15, icon: "https://i.pinimg.com/736x/24/75/93/247593454f25aea68e5d4157016d1f4c.jpg", iconLabel: "" },
];

const slugify = (text) =>
  text.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");

const ConnectPage = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState("community");

  const handleOpenGroup = (group) => {
    navigate(`/chat/${slugify(group.name)}`, {
      state: group, // 👉 sent to ChatRoom
    });
  };

  return (
    <div className="min-h-screen bg-black text-white flex justify-center">
      <div className="
        w-full 
        max-w-sm sm:max-w-md md:max-w-2xl lg:max-w-4xl 
        xl:max-w-6xl 2xl:max-w-7xl 
        mx-auto pb-20
      ">
        <ConnectHeader />
        <ConnectTabs active={tab} onChange={setTab} />

        <div className="mt-4 space-y-3 px-4 sm:px-6 lg:px-8">

          {tab === "community" &&
            mockGroups.map((g, i) => (
              <CommunityCard
                key={i}
                group={g}
                onJoin={handleOpenGroup}   // 👈 enables navigation
              />
            ))}

          {tab === "voice" && (
            <p className="text-sm text-gray-400 px-1 mt-3">
              Voice rooms UI coming next 🔊
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ConnectPage;
