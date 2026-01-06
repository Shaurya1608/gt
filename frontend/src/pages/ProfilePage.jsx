import { useState } from "react";

import ProfileNavbar from "../components/profile/layout/ProfileNavbar";
import ProfileHeaderCard from "../components/profile/layout/ProfileHeaderCard";

import MissionTabs from "../components/profile/stats/MissionTabs";
import MissionStatsCard from "../components/profile/stats/MissionStatsCard";
import OngoingMissionsSection from "../components/profile/missions/OngoingMissionsSection";

const ProfilePage = () => {

  const [activeTab, setActiveTab] = useState("missions");

  // stored avatar (persistent across app)
  const savedAvatar = localStorage.getItem("avatarUrl");

  // avatar currently being used
  const [avatar, setAvatar] = useState(savedAvatar);

  // preview shown immediately after selecting image
  const [previewAvatar, setPreviewAvatar] = useState(savedAvatar);

  // ⭐ placeholder — will connect to Cloudinary later
  const uploadToCloudinary = async (file) => {
    console.warn("Cloudinary not connected yet — using local preview only");

    // return null until you enable Cloudinary
    return null;

    /*
     replace with:

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "<your-preset>");

    const res = await fetch(
      "https://api.cloudinary.com/v1_1/<cloud-name>/image/upload",
      { method: "POST", body: formData }
    );

    const data = await res.json();
    return data.secure_url;
    */
  };

  // triggered when user selects new profile image
  const handleAvatarChange = async (file) => {

    // show instant preview
    const localPreview = URL.createObjectURL(file);
    setPreviewAvatar(localPreview);

    // store preview as temp avatar (syncs to Home)
    localStorage.setItem("avatarUrl", localPreview);

    // future upgrade — push to Cloudinary
    const uploadedUrl = await uploadToCloudinary(file);

    if (!uploadedUrl) return; // keep preview mode active

    // replace preview with real hosted image
    setAvatar(uploadedUrl);
    setPreviewAvatar(uploadedUrl);

    // persist real image globally
    localStorage.setItem("avatarUrl", uploadedUrl);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex justify-center py-6 px-4 sm:px-6 lg:px-8">

      <div className="w-full max-w-sm sm:max-w-md md:max-w-2xl lg:max-w-4xl xl:max-w-6xl 2xl:max-w-7xl bg-black rounded-3xl shadow-2xl pb-10">

        <ProfileNavbar
          balance={3440}
          avatar={previewAvatar}
        />

        <ProfileHeaderCard
          avatar={previewAvatar}
          onAvatarChange={handleAvatarChange}
          stats={{
            coins: 20440,
            crowns: 1000,
            gems: 20000,
          }}
        />

        <MissionTabs
          activeTab={activeTab}
          onChange={setActiveTab}
          counts={{ tournaments: 2, missions: 7, ongoing: 4 }}
        />

        <MissionStatsCard
          completed={10}
          totalMissions={15}
          performance={60}
          rating={4}
          currentStep={2}
        />

        <OngoingMissionsSection 
          missions={[ 
        { image: "https://i.pinimg.com/1200x/6f/4c/a0/6f4ca0f4a8bea57b4191e75528c75376.jpg",
         title: "Gold Summer Event", 
        reward: "Claim Reward",
         xp: "40XP", 
        status: "Starts in 12:50", 
        },
        { image: "https://i.pinimg.com/736x/af/ca/12/afca124bf35229da8841d24ab2ca8c0f.jpg", 
        title: "Battle Arena Series", 
        reward: "Reward Available", 
        xp: "60XP", 
        status: "Starts in 5:20", 

        }, 
        { image: "https://i.pinimg.com/1200x/7f/e2/76/7fe2762045cd672f6f7ed248ca4c407c.jpg", 
        title: "Squad Mission Event", 
        reward: "Claim Reward", 
        xp: "80XP", 
        status: "Available now", 
        }, 
        { image: "https://i.pinimg.com/1200x/8f/08/e6/8f08e6c7397695acc641c95fa35bbad7.jpg", 
        title: "Squad Mission Event", 
        reward: "Claim Reward", 
        xp: "80XP", 
        status: "Available now", 
        }, 
        ]} />

      </div>
    </div>
  );
};

export default ProfilePage;
